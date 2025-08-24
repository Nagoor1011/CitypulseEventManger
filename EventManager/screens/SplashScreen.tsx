import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';

interface SplashScreenProps {
  navigation: any;
}

const SplashScreen: React.FC<SplashScreenProps> = ({navigation}) => {  
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Login"); 
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]); 
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>City Pulse</Text>
      <ActivityIndicator size="large" color="#e91e63" style={styles.spinner} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#000', marginBottom: 20 },
  spinner: { marginTop: 10 },
});

