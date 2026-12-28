export interface PublishedApp {
  slug: string
  name: string
  description: string
  platform: string
  googlePlay?: string
}

export const apps: PublishedApp[] = [
  {
    slug: 'morsa',
    name: 'Morsa',
    description: 'Creates and extracts archives on your device, without internet access, ads or an account.',
    platform: 'Android'
  }
]
