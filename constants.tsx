
import { MenuItem } from './types';

export const COLORS = {
  cream: '#FDFBF7',
  brownDeep: '#3E2723',
  gold: '#D4AF37',
  white: '#FFFFFF',
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'c1',
    name: 'Gayo Gold Signature',
    description: 'A premium full-bodied Arabica from the highlands of Aceh, notes of chocolate and earth.',
    price: 'Rp 45.000',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'c2',
    name: 'Iced Vanilla Velvet',
    description: 'Double shot espresso with silky milk and handcrafted vanilla bean syrup.',
    price: 'Rp 42.000',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b56509d1?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'm1',
    name: 'Nusantara Wagyu Steak',
    description: 'Tender wagyu beef marinated in traditional spices, served with truffle mashed potatoes.',
    price: 'Rp 185.000',
    category: 'Main',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'p1',
    name: 'Golden Croissant',
    description: 'Flaky, buttery layers baked to perfection with a hint of honey glaze.',
    price: 'Rp 35.000',
    category: 'Pastry',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'nc1',
    name: 'Royal Hibiscus Tea',
    description: 'A refreshing floral tea infused with wild berries and citrus.',
    price: 'Rp 38.000',
    category: 'Non-Coffee',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop'
  }
];
