import { sanityClient } from './sanity';

export async function getArtworks() {
    return sanityClient.fetch(`*[_type == "artwork"]{..., "imageUrl": image.asset->url}`);
}

export async function getShopItems() {
    return sanityClient.fetch(`*[_type == "shopItem"]{..., "imageUrl": image.asset->url}`);
}

export async function getServices() {
    return sanityClient.fetch(`*[_type == "service"]`);
}

export async function getAbout() {
    return sanityClient.fetch(`*[_type == "about"][0]{..., "processImageUrl": processImage.asset->url}`);
}