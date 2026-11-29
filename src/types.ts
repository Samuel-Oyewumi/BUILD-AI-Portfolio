export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}
