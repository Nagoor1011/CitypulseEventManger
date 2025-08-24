import { StyleSheet, Text, View , Image} from "react-native";

interface EmptyViewProps {
    imageUrl: string;
    text:string
}

export const EmptyView :React.FC<EmptyViewProps> = ({imageUrl,text}) =>{
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: imageUrl }}
                style={styles.image}
                resizeMode="cover"
            />
            <Text style={styles.text}>{text}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
    },
    image: {
        width: 100,
        height: 100,
        marginTop: 50
    },
    text: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 20,
        color: '#333',
    }
});

export default EmptyView;