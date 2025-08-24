import { TextInput } from "react-native";

interface AppTextFieldProps {
    isRTL: boolean;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
}
export const AppTextField: React.FC<AppTextFieldProps> = ({isRTL,placeholder,value,onChangeText,autoCapitalize,keyboardType,secureTextEntry = false}) =>{
    return(
        <TextInput 
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry = {secureTextEntry}
            autoCapitalize={autoCapitalize}
            keyboardType={keyboardType}
            style = {[styles.textField, {textAlign: isRTL ? 'right' : 'left'}]}
        />
    )
}

const styles = {
    textField: {
        borderWidth: 1,
        borderColor: '#000000',
        marginBottom: 10,
        padding: 10,
        borderRadius: 5,
        fontSize: 16,
    }
}

export default AppTextField;