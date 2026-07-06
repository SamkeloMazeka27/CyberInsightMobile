import { StyleSheet } from 'react-native';

import { COLORS } from '../../../utils/theme/colors';
import { SPACING } from '../../../utils/theme/spacing';
import { TYPOGRAPHY } from '../../../utils/theme/typography';

export default StyleSheet.create({

    container:{

        marginTop:SPACING.xl,

        marginBottom:SPACING.lg,

    },

    greeting:{

        fontSize:TYPOGRAPHY.small,

        color:COLORS.textSecondary,

    },

    name:{

        fontSize:32,

        fontWeight:'700',

        color:COLORS.text,

        marginTop:4,

    },

    subtitle:{

        fontSize:15,

        color:COLORS.textSecondary,

        marginTop:6,

    },

});