import { Pressable, StyleSheet, Text, View } from "react-native";

interface AppBtnProps {
  onPress: () => void;
  text: string;
  disabled?: boolean;
}

export const AppBtn : React.FC<AppBtnProps> =({onPress,text,disabled})=>{
    return(
        <Pressable 
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => (pressed  ?  styles.btnPressed : null)}
        >
            <View style={styles.pressableContainer}>
                <Text style={styles.btnText}>{text}</Text>
            </View>
        </Pressable>
    )
}
const styles = StyleSheet.create({
   pressableContainer: {
    backgroundColor: '#90aeceff',
    paddingHorizontal: 30,
    alignItems: 'center',        
    justifyContent: 'center',    
    marginVertical: 20,
    height: 50,
    borderRadius: 5,
},
    andriodRipple : {
        color: '#ccc',
    },
    btnPressed: {
        opacity: 0.5,
    },
    btnText: {
        color: '#000',
        fontSize: 18,
        fontWeight: 'bold',
        
    }
});

export default AppBtn;