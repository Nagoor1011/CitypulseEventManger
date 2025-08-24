import { StyleSheet, TouchableOpacity, Image } from "react-native";

interface NavBarBtnProps {
  onPress: () => void;
  iconSrc: string;
}

export  const NavBarBtn : React.FC<NavBarBtnProps> = ({onPress,iconSrc}) => {
    return(
        <TouchableOpacity onPress={onPress} style={styles.container}>
            <Image source={{ uri: iconSrc }} style={styles.image} resizeMode="cover" />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    image: { width: 24, height: 24 }
});

export default NavBarBtn;