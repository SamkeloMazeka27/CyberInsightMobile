import { StyleSheet } from 'react-native';

import { COLORS } from '../../../utils/theme/colors';
import { SPACING } from '../../../utils/theme/spacing';
import { RADIUS } from '../../../utils/theme/radius';
import { SHADOW } from '../../../utils/theme/shadows';

export default StyleSheet.create({

    container:{

        marginTop:SPACING.lg,

    },

    title:{

        fontSize:22,

        fontWeight:'700',

        color:COLORS.text,

        marginBottom:SPACING.md,

    },

    row:{

        flexDirection:'row',

        justifyContent:'space-between',

        marginBottom:SPACING.md,

    },

    card:{

        width:'48%',

        backgroundColor:COLORS.surface,

        borderRadius:RADIUS.lg,

        padding:SPACING.lg,

        alignItems:'center',

        ...SHADOW,

    },

    cardTitle:{

        marginTop:12,

        fontWeight:'700',

        color:COLORS.text,

    },

});