import { use, useContext, useEffect, useLayoutEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useTranslation } from "react-i18next";
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import TitleImage from "../component/TitleImage";
import formatDate from "../utils/dateFormatter";
import AppBtn from "../component/AppBtn";
import MapView, {Marker} from 'react-native-maps'
import { useSelector } from "react-redux";
import { RootState } from "../store";

const EventDetailsScreen = ({navigation, route} : any) =>{
    const {t} = useTranslation();
const { eventId } = route.params;
    const appContext = useContext(AppContext)
    const {width} = useWindowDimensions();
    const {language, favorites} = appContext!;
     const event = useSelector((state: RootState) =>
    state.searchEvent.data.find((e) => e.id === eventId)
  );
    

const coords = event?.venue?.location;

const address = [event?.venue?.name, event?.venue?.city?.name, event?.venue?.country?.name]
  .filter(Boolean)
  .join(", ");
const favIcon = favorites.some((fav) => fav.id === eventId) 
    ? require('../assets/star_selected.png') 
    : require('../assets/star_unselected.png');
const isRTL = language === 'ar';

useLayoutEffect(() => {
    navigation.setOptions({
        title: t('eventDetails.title'),
        headerRight: () => (
            <Pressable 
                onPress={() => appContext?.toggleFavorite(event!)}
                style={({pressed}) => (pressed ? styles.buttonPressable : null)}
            >
                <Image source={favIcon} resizeMode="cover" />
            </Pressable>
        )
    })
},[navigation, eventId, favorites, language]);


 if (!event) {
    return <Text>Event not found</Text>;
  }
    return (
        <ScrollView style={styles.container}>
            <Image 
                source={{uri: event.images?.url}} 
                style={{width: width , height: 300}} 
                resizeMode="cover"
            />
            <View style={styles.innerContainer}>
                <Text style={[styles.title, {textAlign: isRTL ? 'right' : 'left'}]}>{event.name}</Text>
                <View style={styles.locationTimeView}>
                    <TitleImage
                        imageSrc={require('../assets/location.png')}
                        text={address}
                        isRTL={isRTL}
                    />
                    <TitleImage
                        imageSrc={require('../assets/calendar.png')}
                        text={formatDate(event?.dates?.start?.localDate)}
                        isRTL={isRTL}
                    />
                </View>
                <AppBtn 
                    text={t('eventDetails.buyTickets')}
                    onPress={()=> Linking.openURL(event.url)}
                    disabled={true}
                />
                {coords &&  (
                    <MapView  
                        style={styles.map}
                        initialRegion={{
                            latitude: parseFloat(coords.latitude),
                            longitude: parseFloat(coords.longitude),
                            latitudeDelta: 0.05,
                            longitudeDelta: 0.05,
                        }}>
                            
                        <Marker
                            coordinate={{
                                latitude: parseFloat(coords.latitude),
                                longitude: parseFloat(coords.longitude),
                            }}
                            title={event?.name}
                        />        
                    </MapView>
                )}
            </View>
        </ScrollView>
        
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        marginHorizontal:16,
        padding:16,
        backgroundColor:'#f5f5f5'
    },
    innerContainer:{
        padding:16
    },
    title:{
        fontSize:24,
        fontWeight:'bold',
        marginBottom:8,
    },
    andriodRipple:{
        color:'#ccc',
    },
    buttonPressable:{
        opacity:0.7
    },
    locationTimeView: {
        borderBottomColor: '#ccc',
        borderBottomWidth:1
    },
    map: {
        height: 200,
        marginTop: 20,
        borderRadius: 10,
    },
})

export default EventDetailsScreen;