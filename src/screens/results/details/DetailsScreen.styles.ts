import { StyleSheet } from 'react-native';



export default StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#F4F8FC',
    padding:20,
  },

  header:{
    flexDirection:'row',
    alignItems:'center',
    marginTop:10,
    marginBottom:20,
  },

  title:{
    fontSize:24,
    fontWeight:'700',
    marginLeft:15,
  },

  card:{
    backgroundColor:'#fff',
    borderRadius:18,
    padding:18,
    marginBottom:15,
    elevation:2,
  },

  key:{
    fontSize:18,
    fontWeight:'700',
    marginBottom:12,
    textTransform:'capitalize',
  },

  row:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginBottom:10,
  },

  subKey:{
    color:'#6B7280',
    flex:1,
    textTransform:'capitalize',
  },

  value:{
    flex:1,
    textAlign:'right',
    fontWeight:'600',
  },

});