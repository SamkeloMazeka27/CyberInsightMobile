import { StyleSheet } from 'react-native';

import { COLORS } from '../../../utils/theme/colors';
import { SPACING } from '../../../utils/theme/spacing';
import { RADIUS } from '../../../utils/theme/radius';

export default StyleSheet.create({

    container:{

        marginTop:SPACING.lg,

        marginBottom:40,

    },

    heading:{

        fontSize:22,

        fontWeight:'700',

        color:COLORS.text,

        marginBottom:SPACING.md,

    },

    empty:{

        color:COLORS.textSecondary,

        marginBottom:20,

    },

    button:{

        backgroundColor:COLORS.primary,

        padding:16,

        borderRadius:RADIUS.lg,

        alignItems:'center',

    },

    buttonText:{

        color:'#fff',

        fontWeight:'700',

    },

});