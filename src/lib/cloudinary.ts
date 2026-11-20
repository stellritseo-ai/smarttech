import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary SDK
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'smart-tech-shopping',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || '',
  secure: true,
});

export { cloudinary };

/**
 * Generate a secure server-signed upload signature for direct Cloudinary uploads
 */
export function generateUploadSignature(folder: string = 'smart-tech-shopping/products') {
  const timestamp = Math.round(new Date().getTime() / 1000);
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!apiSecret) {
    // Development fallback mock signature if credentials aren't configured yet
    return {
      timestamp,
      signature: 'mock_signature_dev',
      apiKey: process.env.CLOUDINARY_API_KEY || 'dev_key',
      cloudName: process.env.CLOUDINARY_CLOUD_NAME || 'smart-tech-shopping',
      folder,
    };
  }

  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp,
      folder,
    },
    apiSecret
  );

  return {
    timestamp,
    signature,
    apiKey: process.env.CLOUDINARY_API_KEY,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    folder,
  };
}

/**
 * Safely delete an asset from Cloudinary
 */
export async function deleteCloudinaryAsset(publicId: string): Promise<boolean> {
  if (!process.env.CLOUDINARY_API_SECRET) {
    console.warn('Cloudinary not configured for delete, skipping:', publicId);
    return true;
  }
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === 'ok';
  } catch (error) {
    console.error('Error deleting Cloudinary asset:', error);
    return false;
  }
}

/**
 * Return optimized URL with dynamic width, height, quality, and format
 */
export function getOptimizedImageUrl(
  urlOrPublicId: string,
  options: {
    width?: number;
    height?: number;
    crop?: 'fill' | 'fit' | 'limit' | 'thumb';
    quality?: number | 'auto';
    format?: 'auto' | 'webp' | 'avif' | 'jpg';
  } = {}
): string {
  if (!urlOrPublicId) return '/placeholder.png';

  // If it's already an external HTTP URL (like Unsplash for seeds)
  if (urlOrPublicId.startsWith('http://') || urlOrPublicId.startsWith('https://')) {
    // If it's a Cloudinary URL, we can inject transformations
    if (urlOrPublicId.includes('res.cloudinary.com')) {
      const parts = urlOrPublicId.split('/upload/');
      if (parts.length === 2) {
        const transforms = [
          options.width ? `w_${options.width}` : '',
          options.height ? `h_${options.height}` : '',
          options.crop ? `c_${options.crop}` : 'c_limit',
          options.quality ? `q_${options.quality}` : 'q_auto',
          options.format ? `f_${options.format}` : 'f_auto',
        ]
          .filter(Boolean)
          .join(',');
        return `${parts[0]}/upload/${transforms}/${parts[1]}`;
      }
    }
    return urlOrPublicId;
  }

  // If it's a publicId
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || 'smart-tech-shopping';
  const transforms = [
    options.width ? `w_${options.width}` : '',
    options.height ? `h_${options.height}` : '',
    options.crop ? `c_${options.crop}` : 'c_limit',
    options.quality ? `q_${options.quality}` : 'q_auto',
    options.format ? `f_${options.format}` : 'f_auto',
  ]
    .filter(Boolean)
    .join(',');

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${urlOrPublicId}`;
}

