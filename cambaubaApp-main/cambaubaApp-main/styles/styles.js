import {StyleSheet} from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
        backgroundColor: "#ffffff",
        overflow:'visible',
    },
    multiBtns: {
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
    },
    oneBtn: {
      
        padding:'15px',
        paddingRight:'30%',
        paddingLeft:'30%',
    },
    twoBtns: {
        flexDirection:'row',
        justifyContent:'space-between',
        padding:10,
    },
    titulo:{
        ////fontSize: '32px',
        marginBottom:20,
        textAlign: "center",
        fontWeight: "bold",
    },
    input:{
        height: 50,
        borderColor: "#ccc",
        borderWidth: 1,
        marginBottom: 15,
        marginHorizontal: 10,
        borderRadius: 5,
        paddingHorizontal: 10,
    },
    espaco: {
        height: 10,
    },
    histv: {
        borderWidth:1,
        borderColor:'#000000',
    },
    histt: {
        padding:'5px',
        paddingLeft:'5%',
        ////fontSize:'15px',
                backgroundColor:'#dfdfdfff',

    },
    ees: {
        backgroundColor:'#b5bbc4ff',
        borderWidth:1,
        borderColor:'#85858dff',
    },
    eap: {
        backgroundColor:'#b1dd6bff',
        borderWidth:1,
        borderColor:'#57ad2fff',
    },

    ene: {
        backgroundColor:'#dd6b6bff',
        borderWidth:1,
        borderColor:'#ad2f2fff',
    },

    ede: {
        color:'green',
        fontWeight:'bold',
    },
    end: {
        color:'red',
        fontWeight:'bold',
    },
    usl: {
        borderWidth:1,
        borderColor:'#000000',
        paddingTop:'3px',
        paddingBottom:'3px',
        gap:'50px',
    },
    usv: {
        flexDirection:'row',
        gap:'35px',
        borderWidth:1,
        borderColor:'#000000',
        paddingTop:'3px',
        paddingBottom:'3px',
    },
    exclBtn: {
        backgroundColor:'#dd6b6bff',
        borderWidth:1,
        borderColor:'#ad2f2fff',
        paddingLeft:'15px',
        paddingRight:'15px',
        fontWeight:'bold',
    },
    card: {
        padding:'15px',
        borderWidth:1,
        backgroundColor: "#dfdfdfff",
    },
    pedidosView: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
        //backgroundColor: "#ffffff",
        backgroundColor: '#8db7d1ff',
        borderWidth:3,
        borderColor: '#455158ff',
    },
    title: {
        //fontSize:'30px',
        textAlign:'center',
        fontWeight:'bold',
    },
    setBtn: {
        flexDirection:'row',
        gap:'25px',
    },
    selOptBtn: {
        borderColor:'#0012cd',
        borderWidth:2,
    },
    OptBtn: {
        borderColor:'#000000',
        borderWidth:1,
    },
    actBtn: {
        paddingTop:'40px',
    },
    si: {
        textAlign:'center',
        //fontSize:'25px',
    },
    siu: {
        fontWeight:'bold',
        color:'red',
        //fontSize:'30px',
    },
    promptText: {
        textAlign:'center',
        fontSize:30,
    },
    promptHl: {
      fontWeight:'bold',  
    },
    promptP: {
        textDecorationLine:'underline',
    },
    yes: {
        backgroundColor:'#b1dd6bff',
        borderWidth:1,
        borderColor:'#57ad2fff',
        width:'35%',
        //fontSize:35,
        //textAlign:'center',
        //alignItems:'center',
        //justifyContent:'center',
        height:50
    },
    no: {
        backgroundColor:'#dd6b6bff',
        borderWidth:1,
        borderColor:'#ad2f2fff',
        width:'35%',
        //fontSize:35,
        //textAlign:'center',
        //alignItems:'center',
        //justifyContent:'center',
        height:50
    },
    yesWait: {
        backgroundColor:'#b5bbc4ff',
        borderWidth:1,
        borderColor:'#85858dff',
        width:'35%',
        
        height:50
    },
    askText: {
        fontSize:35,
        textAlign:'center',
        alignItems:'center',
        justifyContent:'center',
    },
    logt: {
        padding:'5px',
        paddingLeft:'5%',
        ////fontSize:'15px',
        backgroundColor:'#dfdfdfff',
        textAlign:'center',

    },
});
