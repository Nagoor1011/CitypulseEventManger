import { useContext, useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { AppContext } from "../context/AppContext";
import { FlatList, StyleSheet, Text } from "react-native";
import AppListItem from "../component/AppListItem";
import EmptyView from "../component/EmptyView";
import formatDate from "../utils/dateFormatter";
import { SafeAreaView } from "react-native-safe-area-context";

interface profileScreenProps {
    navigation: any;
}
const ProfileScreen : React.FC<profileScreenProps> = ({navigation}) =>{
    const {t} = useTranslation();
    const {favorites,language} = useContext(AppContext)!;
    const isRTL = language === 'ar';
    useLayoutEffect(() => {
        navigation.setOptions({
            title: t('profile.title'),
        });
    }, [navigation]);
    
    const navigateToEventDetails = (event:any) =>{
        navigation.navigate('EventDetails',{event});
    }
    return(
        <SafeAreaView style={styles.container}>
            <Text style={[styles.title, {textAlign: isRTL ? 'right' : 'left'}]}>{t('favorites')}</Text>
            <FlatList
                data={favorites}
                keyExtractor ={(item:any) => item.id}
                renderItem = {({item}:any) =>(
                    <AppListItem
                        isRTL={isRTL}
                        title={item.name}
                        subtitle={`${formatDate(item?.dates?.start?.localDate)} • ${item?.venue?.city?.name}`}
                        actionHandler={() => navigateToEventDetails(item)}  
                    />
                )}
                scrollEnabled={false}
                ListEmptyComponent = {
                    <EmptyView 
                        imageUrl={require('../assets/empty.png')}
                        text={t('home.noEvents')}
                    ></EmptyView>
                }
            />
        </SafeAreaView>
    )
}

export default ProfileScreen;

const styles = StyleSheet.create({
    container:{
        flex:1,
        marginHorizontal:16,
        marginVertical:20,
        padding:16,
        backgroundColor:'#f5f5f5'
    },
     title:{
        fontSize:24,
        fontWeight:'bold',
        marginBottom:8,
    },
})