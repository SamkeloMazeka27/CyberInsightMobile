import { StyleSheet } from 'react-native';

import { COLORS } from '../../utils/theme/colors';
import { SPACING } from '../../utils/theme/spacing';
import { TYPOGRAPHY } from '../../utils/theme/typography';

export default StyleSheet.create({

  container:{

    flexDirection:'row',

    alignItems:'center',

    marginTop:SPACING.md,

    marginBottom:SPACING.lg,

  },

  backButton:{

    marginRight:SPACING.md,

  },

  title:{

    fontSize:TYPOGRAPHY.h2,

    fontWeight:'700',

    color:COLORS.text,

  },

});