import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Formik } from "formik";
import * as Yup from 'yup';
import { AppContext } from "../context/AppContext";
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AppTextField from "../component/AppTextField";
import AppBtn from "../component/AppBtn";

interface LoginScreenProps {
    navigation: any;
}

interface LoginFormValues {
    email: string;
    password: string;
}

const mockUser = [
    {
        "email": "test@citypulse.com",
        "password": "123456",
        "name": "Test User"
    },
    {
        "email": "demo@citypulse.com",
        "password": "password",
        "name": "Demo User"
    }
]
const loginValidationSchema = Yup.object().shape({
    email: Yup.string()
        .email('Please enter valid email')
        .required('Email Address is Required'),
    password: Yup.string()
        .min(6, ({ min }) => `Password must be at least ${min} characters`)
        .required('Password is required'),
})

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
    const { t } = useTranslation();
    const appContext = useContext(AppContext);

    const isRTL = appContext?.language === 'ar';
    const initialValues: LoginFormValues = { email: '', password: '' }; 1
    const handleLogin = async (values: LoginFormValues) => {
        const user = mockUser.find(u => u.email === values.email && u.password === values.password);
        if (!user) {
            Alert.alert('Login Failed', 'Invalid email or password');
            return;
        }
        await AsyncStorage.setItem('userToken', JSON.stringify(values.email));
        navigation.replace('Home');
    }
    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.container}>
                    <Image 
                        source={require('./assets/logo.png')}
                        style={styles.image}
                        resizeMode="cover" />
                    <Formik 
                        initialValues={initialValues} 
                        validationSchema = {loginValidationSchema} 
                        onSubmit={handleLogin}>
                            {({ handleChange,handleSubmit, values, errors, touched, isValid }) => (
                               <>
                                <AppTextField
                                    isRTL={isRTL}
                                    placeholder={t('login.email')}
                                    value={values.email}
                                    onChangeText={handleChange('email')}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                                {touched.email && errors.email && (
                                    <Text style={[
                                        styles.errorText,
                                        isRTL ? styles.rtlText : null
                                    ]}>{errors.email}</Text>
                                )}

                                <AppTextField
                                    isRTL={isRTL}
                                    placeholder={t('login.password')}
                                    value={values.password}
                                    onChangeText={handleChange('password')}
                                    secureTextEntry={true}
                                    autoCapitalize="none"
                                    keyboardType="default" />
                                {touched.password && errors.password && (
                                    <Text style={[
                                        styles.errorText,
                                        isRTL ? styles.rtlText : null
                                    ]}>{errors.password}</Text>
                                )}

                                <AppBtn 
                                    text={t('login.loginBtn')} 
                                    onPress={handleSubmit}
                                    disabled = {!isValid}
                                />

                               </> 
                            )}

                    </Formik>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1 },
  container: { flex: 1, padding: 16, justifyContent: "center",alignItems:"center" },
  errorText: { fontSize: 12, color: 'red' , textAlign:"left"},
  rtlText: { textAlign: "right" },
  image: { alignSelf: "center", width:50, height : 50, marginBottom: 50 },
});

export default LoginScreen;   