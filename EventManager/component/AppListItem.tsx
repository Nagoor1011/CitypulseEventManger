import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface listItemProps {
    isRTL: boolean;
    title:string;
    subtitle:string;
    actionHandler: () => void;
}
const AppListItem : React.FC <listItemProps>= ({isRTL,title,subtitle,actionHandler}) => {
    return(
        <TouchableOpacity onPress={actionHandler}>
            <View style={styles.card}>
                <Text style={[styles.title, {textAlign: isRTL ? 'right' : 'left'}]}>{title}</Text>
                <Text style={[styles.subTitle, {textAlign: isRTL ? 'right' : 'left'}]}>{subtitle}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card:{
        flex:1,
        padding:12,
        marginVertical:8,
        borderRadius:8,
        backgroundColor:'#ffffff',
        shadowColor:'#000',
    },
    title:{
        fontSize:16,
        fontWeight:'bold',
        textAlign:'left',
    },
    subTitle:{
        fontSize:14,
        textAlign:'left',
    }
})
export default AppListItem;