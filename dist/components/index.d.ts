import { QuartzComponent } from '@quartz-community/types';

interface CarouselImage {
    src: string;
    title?: string;
    description?: string;
}
interface CarouselOptions {
    title?: string;
    images: CarouselImage[];
}
declare const _default: (userOptions?: CarouselOptions) => QuartzComponent;

export { type CarouselImage as C, _default as Carousel, type CarouselOptions };
