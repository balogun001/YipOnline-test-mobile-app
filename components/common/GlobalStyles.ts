import { Dimensions, PixelRatio } from 'react-native';

const {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT
} = Dimensions.get('window');

const widthBaseScale = SCREEN_WIDTH / 414;
const heightBaseScale = SCREEN_HEIGHT / 896;

function normalize(size: number, based = 'width') {
    const newSize = (based === 'height') ?
        size * heightBaseScale : size * widthBaseScale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
}

//for width  pixel
const widthPixel = (size: number) => {
    return normalize(size, 'width');
};
//for height  pixel
const heightPixel = (size: number) => {
    return normalize(size, 'height');
};
//for font  pixel
const fontPixel = (size: any) => {
    return heightPixel(size);
};
//for Margin and Padding vertical pixel
const pixelSizeVertical = (size: any) => {
    return heightPixel(size);
};
//for Margin and Padding horizontal pixel
const pixelSizeHorizontal = (size: any) => {
    return widthPixel(size);
};
export {
    widthPixel,
    heightPixel,
    fontPixel,
    pixelSizeVertical,
    pixelSizeHorizontal
};

type FontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';

export const getFontFamily = (weight: FontWeight) => {
    switch (weight) {
        case '100':
        case '200':
            return 'Nunito-ExtraLight';
        case '300':
            return 'Nunito-Light';
        case '400':
            return 'Nunito-Regular';
        case '500':
            return 'Nunito-Medium';
        case '600':
            return 'Nunito-SemiBold';
        case '700':
            return 'Nunito-Bold';
        case '800':
            return 'Nunito-ExtraBold';
        case '900':
            return 'Nunito-Black';
        default:
            return 'Nunito-Regular';
    }
};


export const colors = {
    app_dark_orange: "#FC5522",
    app_dark_grey: "#111113",
    app_inactive_semi_dark_grey: "#4B5563",
    app_light_grey: "#767E93",
    app_white: "#ffffff",
    app_inactive_light_grey: "#D1D5DB",
    app_powder_green: "#008080",
    app_dark_green: "#008080",
    app_light_orange: "#FC552214",
    app_text_grey: "#6B7280",
    app_very_light_grey: "#F3F4F6",
    app_opacity: "rgba(0,0,0,0.3)",
    app_light_red: "#FFEEEA",
    app_off_yellow: "#D8AB21",
    app_success_green: "#12B76A",
    app_error_red: "#FF1E1E",
    app_faint_green: "#E7FAFA",
    app_bg_faint_grey: "#E5E7EB",
    app_start_color: "#FFBB00",
    app_start_bg: "#FFF1CA",
    app_pallette_green: 'rgba(204, 230, 233,0.4)'
};



