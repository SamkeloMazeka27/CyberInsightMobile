import { StyleSheet } from 'react-native';

import { COLORS } from '../../utils/theme/colors';
import { SHADOW } from '../../utils/theme/shadows';
import { RADIUS } from '../../utils/theme/radius';
import { SPACING } from '../../utils/theme/spacing';

export default StyleSheet.create({

  card:{

    backgroundColor:COLORS.surface,

    borderRadius:RADIUS.lg,

    padding:SPACING.lg,

    marginBottom:SPACING.md,

    ...SHADOW,

  },

});