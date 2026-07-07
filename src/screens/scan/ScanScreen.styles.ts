import { StyleSheet } from "react-native";
import { COLORS, SHADOWS } from "../../utils/theme";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
  },

  contentContainer: {
    paddingTop: 20,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 28,
    marginTop: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },

  scanCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 20,
    ...SHADOWS.medium,
    marginBottom: 32,
  },

  scanInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  inputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  inputIcon: {
    paddingLeft: 16,
  },

  scanInput: {
    flex: 1,
    padding: 14,
    fontSize: 15,
    color: COLORS.textPrimary,
  },

  scanButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 14,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.small,
  },

  scanButtonDisabled: {
    opacity: 0.7,
  },

  scanButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "600",
  },

  progressContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  progressText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },

  progressPercentage: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginLeft: 12,
  },

  progressBar: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 3,
  },

  recentUrls: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  recentLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textSecondary,
    marginBottom: 8,
  },

  recentTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  recentTag: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  recentTagText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 16,
  },

  scanTypes: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },

  scanTypeItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    width: "48%",
    borderTopWidth: 3,
    ...SHADOWS.small,
  },

  scanTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  scanTypeText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: "500",
  },

  scanTypeDesc: {
    color: COLORS.textLight,
    fontSize: 10,
    marginTop: 2,
    textAlign: "center",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    width: "92%",
    maxHeight: "85%",
    ...SHADOWS.large,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.white,
  },

  modalSubtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },

  modalClose: {
    padding: 4,
  },

  modalBody: {
    padding: 16,
    maxHeight: "70%",
  },

  modalOverallCard: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },

  modalOverallScore: {
    flexDirection: "row",
    alignItems: "center",
  },

  modalOverallScoreCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.cardBackground,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },

  modalOverallScoreNumber: {
    fontSize: 24,
    fontWeight: "700",
  },

  modalOverallDetails: {
    flex: 1,
  },

  modalOverallStatusLabel: {
    fontSize: 11,
    color: COLORS.textLight,
  },

  modalOverallStatus: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 2,
  },

  modalOverallDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  modalChecksTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 10,
  },

  modalCheckItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
    borderLeftWidth: 4,
    ...SHADOWS.small,
  },

  modalCheckHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modalCheckHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  modalCheckName: {
    fontSize: 13,
    fontWeight: "500",
    color: COLORS.textPrimary,
  },

  modalCheckStatus: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 3,
  },

  modalCheckStatusText: {
    fontSize: 10,
    fontWeight: "600",
  },

  modalCheckDetails: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginLeft: 26,
  },
});