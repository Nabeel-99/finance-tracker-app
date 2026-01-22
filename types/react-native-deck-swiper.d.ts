declare module "react-native-deck-swiper" {
  import { Component } from "react";
  import { TextStyle, ViewStyle } from "react-native";

  export interface SwipeCardProps<T> {
    cards: T[];
    renderCard: (card: T, index: number) => JSX.Element;
    keyExtractor?: (card: T) => string;
    onSwiped?: (index: number) => void;
    onSwipedLeft?: (index: number) => void;
    onSwipedRight?: (index: number) => void;
    onSwipedTop?: (index: number) => void;
    onSwipedBottom?: (index: number) => void;
    onSwipedAll?: () => void;
    onTapCard?: (index: number) => void;
    cardIndex?: number;
    cardVerticalMargin?: number;
    cardHorizontalMargin?: number;
    marginTop?: number;
    marginBottom?: number;
    renderNoMoreCards?: () => JSX.Element;
    stackSize?: number;
    stackScale?: number;
    stackSeparation?: number;
    animateOverlayLabelsOpacity?: boolean;
    animateCardOpacity?: boolean;
    swipeBackCard?: boolean;
    disableBottomSwipe?: boolean;
    disableLeftSwipe?: boolean;
    disableRightSwipe?: boolean;
    disableTopSwipe?: boolean;
    verticalSwipe?: boolean;
    horizontalSwipe?: boolean;
    infinite?: boolean;
    backgroundColor?: string;
    containerStyle?: ViewStyle;
    cardStyle?: ViewStyle;
    overlayLabels?: {
      left?: {
        title?: string;
        style?: {
          label?: TextStyle;
          wrapper?: ViewStyle;
        };
      };
      right?: {
        title?: string;
        style?: {
          label?: TextStyle;
          wrapper?: ViewStyle;
        };
      };
      top?: {
        title?: string;
        style?: {
          label?: TextStyle;
          wrapper?: ViewStyle;
        };
      };
      bottom?: {
        title?: string;
        style?: {
          label?: TextStyle;
          wrapper?: ViewStyle;
        };
      };
    };
  }

  export default class Swiper<T = any> extends Component<SwipeCardProps<T>> {
    swipeLeft(): void;
    swipeRight(): void;
    swipeTop(): void;
    swipeBottom(): void;
    jumpToCardIndex(index: number): void;
  }
}
