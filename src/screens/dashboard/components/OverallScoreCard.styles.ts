import { StyleSheet } from 'react-native';

import { COLORS } from '../../../utils/theme/colors';
import { SPACING } from '../../../utils/theme/spacing';

export default StyleSheet.create({

    title:{
        fontSize:20,
        fontWeight:'700',
        marginBottom:20,
        color:COLORS.text,
    },

    row:{
        flexDirection:'row',
        alignItems:'center',
    },

    circle:{
        width:90,
        height:90,
        borderRadius:45,
        borderWidth:4,
        borderColor:COLORS.primary,
        justifyContent:'center',
        alignItems:'center',
    },

    score:{
        fontSize:32,
        fontWeight:'700',
        color:COLORS.primary,
    },

    outOf:{
        color:COLORS.textSecondary,
    },

    details:{
        marginLeft:20,
    },

    grade:{
        fontSize:22,
        fontWeight:'700',
        color:COLORS.text,
    },

    risk:{
        marginTop:6,
        color:COLORS.textSecondary,
    },

});