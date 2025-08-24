import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AppContext } from "../context/AppContext";
import { AppDispatch, RootState } from "../store";
import { useDispatch, useSelector } from "react-redux";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  Image,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppTextField from "../component/AppTextField";
import AppBtn from "../component/AppBtn";
import AppListItem from "../component/AppListItem";
import EmptyView from "../component/EmptyView";
import { fetchSearchEvents, EventItem } from "../store/EventsSlice";
import formatDate from "../utils/dateFormatter";

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const { language, setLanguage } = useContext(AppContext)!;

  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const { data: events, loading, error } = useSelector(
    (state: RootState) => state.searchEvent
  );

  const toggleLanguage = () => setLanguage(language === "en" ? "ar" : "en");

  const languageIcon =
    language === "en"
      ? require("../assets/en.png")
      : require("../assets/ar.png");
  const profileIcon = require("../assets/profile.png");

  // Header icons
  useLayoutEffect(() => {
    const renderNavIcon = (onPress: () => void, iconSource: any) => (
      <Pressable onPress={onPress} style={{ marginHorizontal: 10 }}>
        <Image source={iconSource} style={{ width: 24, height: 24 }} />
      </Pressable>
    );

    navigation.setOptions({
      title: t("home.title"),
      headerLeft: () =>
        renderNavIcon(() => navigation.navigate("Profile"), profileIcon),
        headerRight: () => renderNavIcon(toggleLanguage, languageIcon),
    });
  }, [navigation, language, languageIcon]);

  useEffect(() => {
    setIsDisabled((!keyword || !city) && loading);
  }, [keyword, city, loading]);

  const handleSearch = () => {
    if (!keyword && !city) return;
    dispatch(fetchSearchEvents({ searchText: keyword, city }));
  };

  const navigateToEventDetails = (eventId: string) => {
    navigation.navigate("EventDetails", { eventId });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <AppTextField
          isRTL={language === "ar"}
          placeholder={t("home.search")}
          value={keyword}
          onChangeText={setKeyword}
          autoCapitalize="none"
        />
        <AppTextField
          isRTL={language === "ar"}
          placeholder={t("home.city")}
          value={city}
          onChangeText={setCity}
          autoCapitalize="none"
        />
        <AppBtn
          text={t("home.searchButton")}
          onPress={handleSearch}
          disabled={isDisabled}
        />
        {loading && <Text style={styles.info}>{t("home.loading")}</Text>}
        {error && <Text style={styles.error}>{error}</Text>}

        {!loading && (
          <FlatList
            data={events}
            keyExtractor={(item: EventItem) => item.id}
            renderItem={({ item }) => (
              <AppListItem
                isRTL={language === "ar"}
                title={item.name}
                subtitle={`${formatDate(item?.dates?.start?.localDate)} • ${item?.venue?.city?.name}`}
                actionHandler={() => navigateToEventDetails(item.id)}
              />
            )}
            scrollEnabled={false}
            ListEmptyComponent={
              <EmptyView
                imageUrl={require("../assets/empty.png")}
                text={t("home.noEvents")}
              />
            }
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 16,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginVertical: 20,
  },
  info: {
    color: "blue",
    textAlign: "center",
    marginVertical: 20,
  },
});

export default HomeScreen;
