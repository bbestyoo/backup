export interface ArrowProps {
    onClick?: () => void;
  }

export interface MenuOptions {
  firstHeading: string,
  paragraph: string,
  menuCards: MenuCards []
}

export interface MenuCards{
  coffeeType: string,
  coffeeImg: string,
  coffeeDesc: string,
  price: string
}

export interface MenuCardsextended extends MenuCards{
  selected: boolean,
  setSelected: React.Dispatch<React.SetStateAction<string >>;
  text: string
}

