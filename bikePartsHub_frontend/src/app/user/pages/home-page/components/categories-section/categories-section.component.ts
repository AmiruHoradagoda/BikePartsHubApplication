import { Component } from '@angular/core';

interface Category {
  title: string;
  description: string;
  imageUrl: string;
  delay?: string;
  navLink: string;
}

@Component({
  selector: 'app-categories-section',
  templateUrl: './categories-section.component.html',
  styleUrls: ['./categories-section.component.scss'],
})
export class CategoriesSectionComponent {
  categories: Category[] = [
    {
      title: 'Parts',
      description:
        'Chains, sprockets, drive belts, and transmission components',
      imageUrl:
        'https://my-files-amiru.s3.us-east-1.amazonaws.com/bike-parts-hub/product-images/chain_kit_SCO.jpeg',
      delay: 'delay-100',
      navLink: '/products?category=PARTS',
    },
    {
      title: 'Body Parts',
      description: 'Premium motorcycle body panels, fairings, and accessories',
      imageUrl:
        'https://my-files-amiru.s3.us-east-1.amazonaws.com/bike-parts-hub/product-images/V3-left_tank_cover-black.jpg',
      delay: 'delay-100',
      navLink: '/products?category=BODY_PARTS',
    },
    {
      title: 'Engine Oil',
      description: 'High-quality synthetic and conventional motor oils',
      imageUrl:
        'https://my-files-amiru.s3.us-east-1.amazonaws.com/bike-parts-hub/product-images/20w_49_motul.jpeg',
      delay: 'delay-200',
      navLink: '/products?category=ENGINE_OIL',
    },
  ];

  bottomCategories: Category[] = [
    {
      title: 'Brake Oil',
      description: 'DOT-approved brake fluids for optimal braking performance',
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/bikepartshubapp.appspot.com/o/20w%2049%20motul.jpeg?alt=media&token=f2a8f155-8d1c-48f6-8d6f-2872a50714ee',
      delay: 'delay-300',
      navLink: '/products?category=BRAKE_OIL',
    },
    {
      title: 'Lubricant Oil',
      description:
        'Specialized lubricants for chains, bearings, and moving parts',
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/bikepartshubapp.appspot.com/o/20w%2050%20servo.jpeg?alt=media&token=4d80efda-55df-47f8-96f7-377e1a2b1768',
      delay: 'delay-400',
      navLink: '/products?category=LUBRICANT',
    },
  ];
}
