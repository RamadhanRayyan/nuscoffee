
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Coffee' | 'Non-Coffee' | 'Main' | 'Pastry';
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
