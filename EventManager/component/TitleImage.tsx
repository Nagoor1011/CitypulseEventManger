import { Image, StyleSheet, Text, View } from "react-native";

interface TitleProps {
    isRTL: boolean;
    imageSrc: string;
    text: string;
}

export const TitleImage : React.FC<TitleProps> = ({isRTL, imageSrc, text}) => {
    return (
        <View >
            <Image
                source={{ uri: imageSrc }}
                resizeMode="cover"
            />
            <Text>{String(text)}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',   
    },
    icon: {
        width: 24,
        height: 24,
    },
    text: {
        fontSize: 16,
        marginLeft: 10,
        width: '80%',
    }
});

export default TitleImage;