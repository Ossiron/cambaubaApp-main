import {View, Text, Button} from "react-native";
import { styles } from "../styles/styles";

const CarregandoScreen = ({usuarioLogado, mudarTela}) =>{
    return(
        <View>
            <Text style = {styles.titulo}>Carregando.</Text>
        </View>
    );
};

export default CarregandoScreen;
