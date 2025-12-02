// (C) Wolfgang Huber 2010-2011

// Script parameters - these are set up by R in the function 'writeReport' when copying the 
//   template for this script from arrayQualityMetrics/inst/scripts into the report.

var highlightInitial = [ false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, true, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, true, true, false, true, false, false, false, true, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, true, true, false, false, false, false, false, false, false, false ];
var arrayMetadata    = [ [ "1", "GSM3895951", "middle_temporal_gyrus_ND_1_08-81", "Sex: female", "expired_age (years): 90+", "diagnosis: ND", "ND", "90+", "female", "CTRL" ], [ "2", "GSM3895952", "middle_temporal_gyrus_ND_2_08-85", "Sex: male", "expired_age (years): 82", "diagnosis: ND", "ND", "82", "male", "CTRL" ], [ "3", "GSM3895953", "middle_temporal_gyrus_ND_4_08-72", "Sex: female", "expired_age (years): 88", "diagnosis: ND", "ND", "88", "female", "CTRL" ], [ "4", "GSM3895954", "middle_temporal_gyrus_ND_5_08-83", "Sex: female", "expired_age (years): 92", "diagnosis: ND", "ND", "92", "female", "CTRL" ], [ "5", "GSM3895955", "middle_temporal_gyrus_ND_6_97-53", "Sex: male", "expired_age (years): 91", "diagnosis: ND", "ND", "91", "male", "CTRL" ], [ "6", "GSM3895956", "middle_temporal_gyrus_ND_7_98-19", "Sex: female", "expired_age (years): 87", "diagnosis: ND", "ND", "87", "female", "CTRL" ], [ "7", "GSM3895957", "middle_temporal_gyrus_ND_8_97-46", "Sex: male", "expired_age (years): 86", "diagnosis: ND", "ND", "86", "male", "CTRL" ], [ "8", "GSM3895958", "middle_temporal_gyrus_ND_9_97-17", "Sex: male", "expired_age (years): 78", "diagnosis: ND", "ND", "78", "male", "CTRL" ], [ "9", "GSM3895959", "middle_temporal_gyrus_ND_10_97-19", "Sex: male", "expired_age (years): 87", "diagnosis: ND", "ND", "87", "male", "CTRL" ], [ "10", "GSM3895960", "middle_temporal_gyrus_ND_11_97-45", "Sex: male", "expired_age (years): 79", "diagnosis: ND", "ND", "79", "male", "CTRL" ], [ "11", "GSM3895961", "middle_temporal_gyrus_ND_12_97-03", "Sex: female", "expired_age (years): 77", "diagnosis: ND", "ND", "77", "female", "CTRL" ], [ "12", "GSM3895962", "middle_temporal_gyrus_ND_25_99-04", "Sex: male", "expired_age (years): 77", "diagnosis: ND", "ND", "77", "male", "CTRL" ], [ "13", "GSM3895963", "middle_temporal_gyrus_ND_26_99-27", "Sex: female", "expired_age (years): 88", "diagnosis: ND", "ND", "88", "female", "CTRL" ], [ "14", "GSM3895964", "middle_temporal_gyrus_ND_27_92-10", "Sex: male", "expired_age (years): 85", "diagnosis: ND", "ND", "85", "male", "CTRL" ], [ "15", "GSM3895965", "middle_temporal_gyrus_ND_28_92-14", "Sex: female", "expired_age (years): 95", "diagnosis: ND", "ND", "95", "female", "CTRL" ], [ "16", "GSM3895966", "middle_temporal_gyrus_ND_29_92-32", "Sex: female", "expired_age (years): 102", "diagnosis: ND", "ND", "102", "female", "CTRL" ], [ "17", "GSM3895967", "middle_temporal_gyrus_ND_30_93-07", "Sex: male", "expired_age (years): 89", "diagnosis: ND", "ND", "89", "male", "CTRL" ], [ "18", "GSM3895968", "middle_temporal_gyrus_ND_31_95-02", "Sex: male", "expired_age (years): 70", "diagnosis: ND", "ND", "70", "male", "CTRL" ], [ "19", "GSM3895969", "middle_temporal_gyrus_ND_32_96-44", "Sex: female", "expired_age (years): 82", "diagnosis: ND", "ND", "82", "female", "CTRL" ], [ "20", "GSM3895970", "middle_temporal_gyrus_ND_33_96-39", "Sex: female", "expired_age (years): 73", "diagnosis: ND", "ND", "73", "female", "CTRL" ], [ "21", "GSM3895971", "middle_temporal_gyrus_ND_34_96-30", "Sex: male", "expired_age (years): 90+", "diagnosis: ND", "ND", "90+", "male", "CTRL" ], [ "22", "GSM3895972", "middle_temporal_gyrus_ND_36_96-22", "Sex: male", "expired_age (years): 94", "diagnosis: ND", "ND", "94", "male", "CTRL" ], [ "23", "GSM3895973", "middle_temporal_gyrus_ND_37_96-28", "Sex: female", "expired_age (years): 96", "diagnosis: ND", "ND", "96", "female", "CTRL" ], [ "24", "GSM3895974", "middle_temporal_gyrus_ND_38_96-32", "Sex: female", "expired_age (years): 85", "diagnosis: ND", "ND", "85", "female", "CTRL" ], [ "25", "GSM3895975", "middle_temporal_gyrus_ND_39_96-35", "Sex: male", "expired_age (years): 84", "diagnosis: ND", "ND", "84", "male", "CTRL" ], [ "26", "GSM3895976", "middle_temporal_gyrus_ND_40_96-16", "Sex: male", "expired_age (years): 83", "diagnosis: ND", "ND", "83", "male", "CTRL" ], [ "27", "GSM3895977", "middle_temporal_gyrus_ND_41_05-14", "Sex: female", "expired_age (years): 90+", "diagnosis: ND", "ND", "90+", "female", "CTRL" ], [ "28", "GSM3895978", "middle_temporal_gyrus_ND_42_06-68", "Sex: female", "expired_age (years): 87", "diagnosis: ND", "ND", "87", "female", "CTRL" ], [ "29", "GSM3895979", "middle_temporal_gyrus_ND_43_04-52", "Sex: male", "expired_age (years): 85", "diagnosis: ND", "ND", "85", "male", "CTRL" ], [ "30", "GSM3895980", "middle_temporal_gyrus_ND_44_04-38", "Sex: female", "expired_age (years): 83", "diagnosis: ND", "ND", "83", "female", "CTRL" ], [ "31", "GSM3895981", "middle_temporal_gyrus_ND_45_06-02", "Sex: male", "expired_age (years): 84", "diagnosis: ND", "ND", "84", "male", "CTRL" ], [ "32", "GSM3895982", "middle_temporal_gyrus_ND_46_06-03", "Sex: male", "expired_age (years): 88", "diagnosis: ND", "ND", "88", "male", "CTRL" ], [ "33", "GSM3895983", "middle_temporal_gyrus_ND_47_06-13", "Sex: female", "expired_age (years): 98", "diagnosis: ND", "ND", "98", "female", "CTRL" ], [ "34", "GSM3895984", "middle_temporal_gyrus_ND_48_06-53", "Sex: male", "expired_age (years): 85", "diagnosis: ND", "ND", "85", "male", "CTRL" ], [ "35", "GSM3895985", "middle_temporal_gyrus_ND_49_04-62", "Sex: female", "expired_age (years): 86", "diagnosis: ND", "ND", "86", "female", "CTRL" ], [ "36", "GSM3895986", "middle_temporal_gyrus_ND_50_05-18", "Sex: female", "expired_age (years): 87", "diagnosis: ND", "ND", "87", "female", "CTRL" ], [ "37", "GSM3895987", "middle_temporal_gyrus_ND_51_06-35", "Sex: male", "expired_age (years): 89", "diagnosis: ND", "ND", "89", "male", "CTRL" ], [ "38", "GSM3895988", "middle_temporal_gyrus_ND_52_06-57", "Sex: male", "expired_age (years): 92", "diagnosis: ND", "ND", "92", "male", "CTRL" ], [ "39", "GSM3895989", "middle_temporal_gyrus_ND_53_04-30", "Sex: female", "expired_age (years): 78", "diagnosis: ND", "ND", "78", "female", "CTRL" ], [ "40", "GSM3895990", "middle_temporal_gyrus_ND_54_06-32", "Sex: female", "expired_age (years): 77", "diagnosis: ND", "ND", "77", "female", "CTRL" ], [ "41", "GSM3895991", "middle_temporal_gyrus_ND_55_06-49", "Sex: male", "expired_age (years): 91", "diagnosis: ND", "ND", "91", "male", "CTRL" ], [ "42", "GSM3895992", "middle_temporal_gyrus_ND_56_06-61", "Sex: male", "expired_age (years): 100", "diagnosis: ND", "ND", "100", "male", "CTRL" ], [ "43", "GSM3895993", "middle_temporal_gyrus_ND_57_05-36", "Sex: male", "expired_age (years): 82", "diagnosis: ND", "ND", "82", "male", "CTRL" ], [ "44", "GSM3895994", "middle_temporal_gyrus_ND_58_06-15", "Sex: female", "expired_age (years): 87", "diagnosis: ND", "ND", "87", "female", "CTRL" ], [ "45", "GSM3895995", "middle_temporal_gyrus_ND_59_06-21", "Sex: male", "expired_age (years): 73", "diagnosis: ND", "ND", "73", "male", "CTRL" ], [ "46", "GSM3895996", "middle_temporal_gyrus_ND_60_05-20", "Sex: male", "expired_age (years): 75", "diagnosis: ND", "ND", "75", "male", "CTRL" ], [ "47", "GSM3895997", "middle_temporal_gyrus_ND_61_04-31", "Sex: male", "expired_age (years): 82", "diagnosis: ND", "ND", "82", "male", "CTRL" ], [ "48", "GSM3895998", "middle_temporal_gyrus_ND_62_04-64", "Sex: female", "expired_age (years): 90+", "diagnosis: ND", "ND", "90+", "female", "CTRL" ], [ "49", "GSM3895999", "middle_temporal_gyrus_ND_63_05-28", "Sex: female", "expired_age (years): 96", "diagnosis: ND", "ND", "96", "female", "CTRL" ], [ "50", "GSM3896000", "middle_temporal_gyrus_ND_64_06-63", "Sex: female", "expired_age (years): 84", "diagnosis: ND", "ND", "84", "female", "CTRL" ], [ "51", "GSM3896001", "middle_temporal_gyrus_ND_65_07-70", "Sex: male", "expired_age (years): 80", "diagnosis: ND", "ND", "80", "male", "CTRL" ], [ "52", "GSM3896002", "middle_temporal_gyrus_ND_66_07-18", "Sex: male", "expired_age (years): 86", "diagnosis: ND", "ND", "86", "male", "CTRL" ], [ "53", "GSM3896003", "middle_temporal_gyrus_ND_67_08-44", "Sex: female", "expired_age (years): 91", "diagnosis: ND", "ND", "91", "female", "CTRL" ], [ "54", "GSM3896004", "middle_temporal_gyrus_ND_68_07-46", "Sex: female", "expired_age (years): 91", "diagnosis: ND", "ND", "91", "female", "CTRL" ], [ "55", "GSM3896005", "middle_temporal_gyrus_ND_69_08-04", "Sex: female", "expired_age (years): 94", "diagnosis: ND", "ND", "94", "female", "CTRL" ], [ "56", "GSM3896006", "middle_temporal_gyrus_ND_70_08-35", "Sex: male", "expired_age (years): 87", "diagnosis: ND", "ND", "87", "male", "CTRL" ], [ "57", "GSM3896007", "middle_temporal_gyrus_ND_71_07-11", "Sex: female", "expired_age (years): 75", "diagnosis: ND", "ND", "75", "female", "CTRL" ], [ "58", "GSM3896008", "middle_temporal_gyrus_ND_72_07-30", "Sex: male", "expired_age (years): 74", "diagnosis: ND", "ND", "74", "male", "CTRL" ], [ "59", "GSM3896009", "middle_temporal_gyrus_ND_73_08-40", "Sex: male", "expired_age (years): 76", "diagnosis: ND", "ND", "76", "male", "CTRL" ], [ "60", "GSM3896010", "middle_temporal_gyrus_ND_74_08-55", "Sex: male", "expired_age (years): 71", "diagnosis: ND", "ND", "71", "male", "CTRL" ], [ "61", "GSM3896011", "middle_temporal_gyrus_ND_75_02-24", "Sex: male", "expired_age (years): 87", "diagnosis: ND", "ND", "87", "male", "CTRL" ], [ "62", "GSM3896012", "middle_temporal_gyrus_ND_76_03-17", "Sex: male", "expired_age (years): 90+", "diagnosis: ND", "ND", "90+", "male", "CTRL" ], [ "63", "GSM3896013", "middle_temporal_gyrus_ND_77_03-28", "Sex: male", "expired_age (years): 80", "diagnosis: ND", "ND", "80", "male", "CTRL" ], [ "64", "GSM3896014", "middle_temporal_gyrus_ND_78_04-19", "Sex: male", "expired_age (years): 84", "diagnosis: ND", "ND", "84", "male", "CTRL" ], [ "65", "GSM3896015", "middle_temporal_gyrus_ND_79_03-15", "Sex: male", "expired_age (years): 80", "diagnosis: ND", "ND", "80", "male", "CTRL" ], [ "66", "GSM3896016", "middle_temporal_gyrus_ND_80_03-41", "Sex: male", "expired_age (years): 89", "diagnosis: ND", "ND", "89", "male", "CTRL" ], [ "67", "GSM3896017", "middle_temporal_gyrus_ND_81_00-49", "Sex: female", "expired_age (years): 86", "diagnosis: ND", "ND", "86", "female", "CTRL" ], [ "68", "GSM3896018", "middle_temporal_gyrus_ND_82_02-04", "Sex: female", "expired_age (years): 80", "diagnosis: ND", "ND", "80", "female", "CTRL" ], [ "69", "GSM3896019", "middle_temporal_gyrus_ND_83_02-12", "Sex: male", "expired_age (years): 92", "diagnosis: ND", "ND", "92", "male", "CTRL" ], [ "70", "GSM3896020", "middle_temporal_gyrus_ND_84_00-53", "Sex: female", "expired_age (years): 83", "diagnosis: ND", "ND", "83", "female", "CTRL" ], [ "71", "GSM3896021", "middle_temporal_gyrus_ND_85_01-36", "Sex: female", "expired_age (years): 86", "diagnosis: ND", "ND", "86", "female", "CTRL" ], [ "72", "GSM3896022", "middle_temporal_gyrus_ND_86_00-38", "Sex: female", "expired_age (years): 91", "diagnosis: ND", "ND", "91", "female", "CTRL" ], [ "73", "GSM3896023", "middle_temporal_gyrus_ND_87_03-11", "Sex: female", "expired_age (years): 95", "diagnosis: ND", "ND", "95", "female", "CTRL" ], [ "74", "GSM3896024", "middle_temporal_gyrus_ND_88_03-47", "Sex: female", "expired_age (years): 95", "diagnosis: ND", "ND", "95", "female", "CTRL" ], [ "75", "GSM3896025", "middle_temporal_gyrus_ND_89_04-05", "Sex: female", "expired_age (years): 82", "diagnosis: ND", "ND", "82", "female", "CTRL" ], [ "76", "GSM3896026", "middle_temporal_gyrus_ND_90_99-31", "Sex: female", "expired_age (years): 85", "diagnosis: ND", "ND", "85", "female", "CTRL" ], [ "77", "GSM3896027", "middle_temporal_gyrus_ND_91_02-06", "Sex: female", "expired_age (years): 87", "diagnosis: ND", "ND", "87", "female", "CTRL" ], [ "78", "GSM3896028", "middle_temporal_gyrus_ND_92_02-08", "Sex: male", "expired_age (years): 95", "diagnosis: ND", "ND", "95", "male", "CTRL" ], [ "79", "GSM3896029", "middle_temporal_gyrus_ND_93_03-58", "Sex: female", "expired_age (years): 85", "diagnosis: ND", "ND", "85", "female", "CTRL" ], [ "80", "GSM3896030", "middle_temporal_gyrus_ND_94_99-58", "Sex: female", "expired_age (years): 91", "diagnosis: ND", "ND", "91", "female", "CTRL" ], [ "81", "GSM3896031", "middle_temporal_gyrus_ND_95_03-66", "Sex: female", "expired_age (years): 89", "diagnosis: ND", "ND", "89", "female", "CTRL" ], [ "82", "GSM3896112", "middle_temporal_gyrus_ND_186_95-30", "Sex: male", "expired_age (years): 75", "diagnosis: ND", "ND", "75", "male", "CTRL" ], [ "83", "GSM3896113", "middle_temporal_gyrus_ND_187_95-36", "Sex: female", "expired_age (years): 92", "diagnosis: ND", "ND", "92", "female", "CTRL" ], [ "84", "GSM3896114", "middle_temporal_gyrus_ND_188_95-38", "Sex: female", "expired_age (years): 81", "diagnosis: ND", "ND", "81", "female", "CTRL" ], [ "85", "GSM3896115", "middle_temporal_gyrus_ND_189_95-03", "Sex: female", "expired_age (years): 77", "diagnosis: ND", "ND", "77", "female", "CTRL" ], [ "86", "GSM3896126", "middle_temporal_gyrus_ND_200_94-35", "Sex: female", "expired_age (years): 78", "diagnosis: ND", "ND", "78", "female", "CTRL" ], [ "87", "GSM3896134", "middle_temporal_gyrus_ND_13_96-45", "Sex: male", "expired_age (years): 72", "diagnosis: ND", "ND", "72", "male", "CTRL" ], [ "88", "GSM3896135", "middle_temporal_gyrus_ND_19_98-33", "Sex: female", "expired_age (years): 82", "diagnosis: ND", "ND", "82", "female", "CTRL" ], [ "89", "GSM3896136", "middle_temporal_gyrus_ND_14_97-09", "Sex: female", "expired_age (years): 81", "diagnosis: ND", "ND", "81", "female", "CTRL" ], [ "90", "GSM3896137", "middle_temporal_gyrus_ND_20_99-29", "Sex: male", "expired_age (years): 81", "diagnosis: ND", "ND", "81", "male", "CTRL" ], [ "91", "GSM3896138", "middle_temporal_gyrus_ND_15_97-10", "Sex: male", "expired_age (years): 79", "diagnosis: ND", "ND", "79", "male", "CTRL" ], [ "92", "GSM3896139", "middle_temporal_gyrus_ND_21_99-22", "Sex: male", "expired_age (years): 91", "diagnosis: ND", "ND", "91", "male", "CTRL" ], [ "93", "GSM3896140", "middle_temporal_gyrus_ND_16_97-02", "Sex: male", "expired_age (years): 81", "diagnosis: ND", "ND", "81", "male", "CTRL" ], [ "94", "GSM3896141", "middle_temporal_gyrus_ND_22_99-02", "Sex: female", "expired_age (years): 70", "diagnosis: ND", "ND", "70", "female", "CTRL" ], [ "95", "GSM3896142", "middle_temporal_gyrus_ND_17_97-14", "Sex: male", "expired_age (years): 76", "diagnosis: ND", "ND", "76", "male", "CTRL" ], [ "96", "GSM3896143", "middle_temporal_gyrus_ND_23_98-22", "Sex: male", "expired_age (years): 90+", "diagnosis: ND", "ND", "90+", "male", "CTRL" ], [ "97", "GSM3896144", "middle_temporal_gyrus_ND_18_97-37", "Sex: male", "expired_age (years): 83", "diagnosis: ND", "ND", "83", "male", "CTRL" ], [ "98", "GSM3896145", "middle_temporal_gyrus_ND_24_98-32", "Sex: male", "expired_age (years): 83", "diagnosis: ND", "ND", "83", "male", "CTRL" ], [ "99", "GSM3896032", "middle_temporal_gyrus_AD_96_02-41", "Sex: male", "expired_age (years): 80", "diagnosis: AD", "AD", "80", "male", "AD" ], [ "100", "GSM3896033", "middle_temporal_gyrus_AD_97_03-04", "Sex: female", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "female", "AD" ], [ "101", "GSM3896034", "middle_temporal_gyrus_AD_98_02-28", "Sex: female", "expired_age (years): 92", "diagnosis: AD", "AD", "92", "female", "AD" ], [ "102", "GSM3896035", "middle_temporal_gyrus_AD_99_03-18", "Sex: female", "expired_age (years): 77", "diagnosis: AD", "AD", "77", "female", "AD" ], [ "103", "GSM3896036", "middle_temporal_gyrus_AD_100_03-21", "Sex: female", "expired_age (years): 84", "diagnosis: AD", "AD", "84", "female", "AD" ], [ "104", "GSM3896037", "middle_temporal_gyrus_AD_101_03-27", "Sex: female", "expired_age (years): 91", "diagnosis: AD", "AD", "91", "female", "AD" ], [ "105", "GSM3896038", "middle_temporal_gyrus_AD_102_01-45", "Sex: female", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "female", "AD" ], [ "106", "GSM3896039", "middle_temporal_gyrus_AD_103_01-48", "Sex: female", "expired_age (years): 97", "diagnosis: AD", "AD", "97", "female", "AD" ], [ "107", "GSM3896040", "middle_temporal_gyrus_AD_104_01-53", "Sex: female", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "female", "AD" ], [ "108", "GSM3896041", "middle_temporal_gyrus_AD_105_08-45", "Sex: male", "expired_age (years): 78", "diagnosis: AD", "AD", "78", "male", "AD" ], [ "109", "GSM3896042", "middle_temporal_gyrus_AD_106_08-20", "Sex: male", "expired_age (years): 76", "diagnosis: AD", "AD", "76", "male", "AD" ], [ "110", "GSM3896043", "middle_temporal_gyrus_AD_107_07-50", "Sex: male", "expired_age (years): 81", "diagnosis: AD", "AD", "81", "male", "AD" ], [ "111", "GSM3896044", "middle_temporal_gyrus_AD_108_07-69", "Sex: male", "expired_age (years): 80", "diagnosis: AD", "AD", "80", "male", "AD" ], [ "112", "GSM3896045", "middle_temporal_gyrus_AD_109_07-34", "Sex: female", "expired_age (years): 86", "diagnosis: AD", "AD", "86", "female", "AD" ], [ "113", "GSM3896046", "middle_temporal_gyrus_AD_110_08-89", "Sex: female", "expired_age (years): 81", "diagnosis: AD", "AD", "81", "female", "AD" ], [ "114", "GSM3896047", "middle_temporal_gyrus_AD_111_08-06", "Sex: male", "expired_age (years): 79", "diagnosis: AD", "AD", "79", "male", "AD" ], [ "115", "GSM3896048", "middle_temporal_gyrus_AD_112_07-64", "Sex: female", "expired_age (years): 91", "diagnosis: AD", "AD", "91", "female", "AD" ], [ "116", "GSM3896049", "middle_temporal_gyrus_AD_113_07-57", "Sex: female", "expired_age (years): 91", "diagnosis: AD", "AD", "91", "female", "AD" ], [ "117", "GSM3896050", "middle_temporal_gyrus_AD_114_08-05", "Sex: female", "expired_age (years): 89", "diagnosis: AD", "AD", "89", "female", "AD" ], [ "118", "GSM3896051", "middle_temporal_gyrus_AD_115_07-54", "Sex: female", "expired_age (years): 82", "diagnosis: AD", "AD", "82", "female", "AD" ], [ "119", "GSM3896052", "middle_temporal_gyrus_AD_116_07-21", "Sex: female", "expired_age (years): 92", "diagnosis: AD", "AD", "92", "female", "AD" ], [ "120", "GSM3896053", "middle_temporal_gyrus_AD_118_08-82", "Sex: male", "expired_age (years): 86", "diagnosis: AD", "AD", "86", "male", "AD" ], [ "121", "GSM3896054", "middle_temporal_gyrus_AD_119_07-49", "Sex: female", "expired_age (years): 82", "diagnosis: AD", "AD", "82", "female", "AD" ], [ "122", "GSM3896055", "middle_temporal_gyrus_AD_120_08-69", "Sex: female", "expired_age (years): 86", "diagnosis: AD", "AD", "86", "female", "AD" ], [ "123", "GSM3896056", "middle_temporal_gyrus_AD_121_07-15", "Sex: male", "expired_age (years): 80", "diagnosis: AD", "AD", "80", "male", "AD" ], [ "124", "GSM3896057", "middle_temporal_gyrus_AD_122_08-10", "Sex: female", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "female", "AD" ], [ "125", "GSM3896058", "middle_temporal_gyrus_AD_123_07-27", "Sex: male", "expired_age (years): 92", "diagnosis: AD", "AD", "92", "male", "AD" ], [ "126", "GSM3896059", "middle_temporal_gyrus_AD_124_07-29", "Sex: female", "expired_age (years): 90+", "diagnosis: AD", "AD", "90+", "female", "AD" ], [ "127", "GSM3896060", "middle_temporal_gyrus_AD_126_08-48", "Sex: female", "expired_age (years): 88", "diagnosis: AD", "AD", "88", "female", "AD" ], [ "128", "GSM3896061", "middle_temporal_gyrus_AD_127_08-01", "Sex: male", "expired_age (years): 90+", "diagnosis: AD", "AD", "90+", "male", "AD" ], [ "129", "GSM3896062", "middle_temporal_gyrus_AD_128_08-29", "Sex: male", "expired_age (years): 90+", "diagnosis: AD", "AD", "90+", "male", "AD" ], [ "130", "GSM3896063", "middle_temporal_gyrus_AD_129_08-30", "Sex: male", "expired_age (years): 72", "diagnosis: AD", "AD", "72", "male", "AD" ], [ "131", "GSM3896064", "middle_temporal_gyrus_AD_130_08-37", "Sex: male", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "male", "AD" ], [ "132", "GSM3896065", "middle_temporal_gyrus_AD_131_02-39", "Sex: male", "expired_age (years): 75", "diagnosis: AD", "AD", "75", "male", "AD" ], [ "133", "GSM3896066", "middle_temporal_gyrus_AD_132_01-32", "Sex: female", "expired_age (years): 86", "diagnosis: AD", "AD", "86", "female", "AD" ], [ "134", "GSM3896067", "middle_temporal_gyrus_AD_133_02-35", "Sex: female", "expired_age (years): 95", "diagnosis: AD", "AD", "95", "female", "AD" ], [ "135", "GSM3896068", "middle_temporal_gyrus_AD_134_03-14", "Sex: male", "expired_age (years): 95", "diagnosis: AD", "AD", "95", "male", "AD" ], [ "136", "GSM3896069", "middle_temporal_gyrus_AD_135_03-34", "Sex: female", "expired_age (years): 88", "diagnosis: AD", "AD", "88", "female", "AD" ], [ "137", "GSM3896070", "middle_temporal_gyrus_AD_136_01-16", "Sex: male", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "male", "AD" ], [ "138", "GSM3896071", "middle_temporal_gyrus_AD_137_01-28", "Sex: female", "expired_age (years): 81", "diagnosis: AD", "AD", "81", "female", "AD" ], [ "139", "GSM3896072", "middle_temporal_gyrus_AD_138_02-07", "Sex: male", "expired_age (years): 83", "diagnosis: AD", "AD", "83", "male", "AD" ], [ "140", "GSM3896073", "middle_temporal_gyrus_AD_183_97-24", "Sex: female", "expired_age (years): 85", "diagnosis: AD", "AD", "85", "female", "AD" ], [ "141", "GSM3896074", "middle_temporal_gyrus_AD_139_02-09", "Sex: female", "expired_age (years): 95", "diagnosis: AD", "AD", "95", "female", "AD" ], [ "142", "GSM3896075", "middle_temporal_gyrus_AD_140_02-19", "Sex: male", "expired_age (years): 81", "diagnosis: AD", "AD", "81", "male", "AD" ], [ "143", "GSM3896076", "middle_temporal_gyrus_AD_141_03-32", "Sex: male", "expired_age (years): 83", "diagnosis: AD", "AD", "83", "male", "AD" ], [ "144", "GSM3896077", "middle_temporal_gyrus_AD_142_03-36", "Sex: male", "expired_age (years): 85", "diagnosis: AD", "AD", "85", "male", "AD" ], [ "145", "GSM3896078", "middle_temporal_gyrus_AD_143_01-07", "Sex: female", "expired_age (years): 85", "diagnosis: AD", "AD", "85", "female", "AD" ], [ "146", "GSM3896079", "middle_temporal_gyrus_AD_144_00-35", "Sex: male", "expired_age (years): 94", "diagnosis: AD", "AD", "94", "male", "AD" ], [ "147", "GSM3896080", "middle_temporal_gyrus_AD_145_00-54", "Sex: male", "expired_age (years): 97", "diagnosis: AD", "AD", "97", "male", "AD" ], [ "148", "GSM3896081", "middle_temporal_gyrus_AD_146_00-28", "Sex: female", "expired_age (years): 82", "diagnosis: AD", "AD", "82", "female", "AD" ], [ "149", "GSM3896082", "middle_temporal_gyrus_AD_147_00-10", "Sex: male", "expired_age (years): 91", "diagnosis: AD", "AD", "91", "male", "AD" ], [ "150", "GSM3896083", "middle_temporal_gyrus_AD_149_99-61", "Sex: male", "expired_age (years): 92", "diagnosis: AD", "AD", "92", "male", "AD" ], [ "151", "GSM3896084", "middle_temporal_gyrus_AD_184_04-33", "Sex: male", "expired_age (years): 70", "diagnosis: AD", "AD", "70", "male", "AD" ], [ "152", "GSM3896085", "middle_temporal_gyrus_AD_150_00-08", "Sex: male", "expired_age (years): 84", "diagnosis: AD", "AD", "84", "male", "AD" ], [ "153", "GSM3896086", "middle_temporal_gyrus_AD_151_99-21", "Sex: male", "expired_age (years): 86", "diagnosis: AD", "AD", "86", "male", "AD" ], [ "154", "GSM3896087", "middle_temporal_gyrus_AD_152_01-11", "Sex: female", "expired_age (years): 95", "diagnosis: AD", "AD", "95", "female", "AD" ], [ "155", "GSM3896088", "middle_temporal_gyrus_AD_153_98-28", "Sex: male", "expired_age (years): 88", "diagnosis: AD", "AD", "88", "male", "AD" ], [ "156", "GSM3896089", "middle_temporal_gyrus_AD_154_00-04", "Sex: male", "expired_age (years): 79", "diagnosis: AD", "AD", "79", "male", "AD" ], [ "157", "GSM3896090", "middle_temporal_gyrus_AD_155_00-13", "Sex: male", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "male", "AD" ], [ "158", "GSM3896091", "middle_temporal_gyrus_AD_156_00-33", "Sex: female", "expired_age (years): 73", "diagnosis: AD", "AD", "73", "female", "AD" ], [ "159", "GSM3896092", "middle_temporal_gyrus_AD_157_00-50", "Sex: female", "expired_age (years): 90+", "diagnosis: AD", "AD", "90+", "female", "AD" ], [ "160", "GSM3896093", "middle_temporal_gyrus_AD_158_99-15", "Sex: male", "expired_age (years): 83", "diagnosis: AD", "AD", "83", "male", "AD" ], [ "161", "GSM3896094", "middle_temporal_gyrus_AD_159_99-48", "Sex: female", "expired_age (years): 85", "diagnosis: AD", "AD", "85", "female", "AD" ], [ "162", "GSM3896095", "middle_temporal_gyrus_AD_160_99-13", "Sex: male", "expired_age (years): 74", "diagnosis: AD", "AD", "74", "male", "AD" ], [ "163", "GSM3896096", "middle_temporal_gyrus_AD_161_05-37", "Sex: male", "expired_age (years): 71", "diagnosis: AD", "AD", "71", "male", "AD" ], [ "164", "GSM3896097", "middle_temporal_gyrus_AD_162_06-52", "Sex: female", "expired_age (years): 78", "diagnosis: AD", "AD", "78", "female", "AD" ], [ "165", "GSM3896098", "middle_temporal_gyrus_AD_163_05-39", "Sex: male", "expired_age (years): 82", "diagnosis: AD", "AD", "82", "male", "AD" ], [ "166", "GSM3896099", "middle_temporal_gyrus_AD_164_06-37", "Sex: male", "expired_age (years): 85", "diagnosis: AD", "AD", "85", "male", "AD" ], [ "167", "GSM3896100", "middle_temporal_gyrus_AD_165_04-49", "Sex: female", "expired_age (years): 96", "diagnosis: AD", "AD", "96", "female", "AD" ], [ "168", "GSM3896101", "middle_temporal_gyrus_AD_166_05-52", "Sex: female", "expired_age (years): 70", "diagnosis: AD", "AD", "70", "female", "AD" ], [ "169", "GSM3896102", "middle_temporal_gyrus_AD_167_06-67", "Sex: female", "expired_age (years): 78", "diagnosis: AD", "AD", "78", "female", "AD" ], [ "170", "GSM3896103", "middle_temporal_gyrus_AD_168_04-16", "Sex: female", "expired_age (years): 77", "diagnosis: AD", "AD", "77", "female", "AD" ], [ "171", "GSM3896104", "middle_temporal_gyrus_AD_169_04-28", "Sex: female", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "female", "AD" ], [ "172", "GSM3896105", "middle_temporal_gyrus_AD_170_04-06", "Sex: male", "expired_age (years): 84", "diagnosis: AD", "AD", "84", "male", "AD" ], [ "173", "GSM3896106", "middle_temporal_gyrus_AD_171_05-01", "Sex: male", "expired_age (years): 98", "diagnosis: AD", "AD", "98", "male", "AD" ], [ "174", "GSM3896107", "middle_temporal_gyrus_AD_172_03-40", "Sex: male", "expired_age (years): 75", "diagnosis: AD", "AD", "75", "male", "AD" ], [ "175", "GSM3896108", "middle_temporal_gyrus_AD_173_03-54", "Sex: male", "expired_age (years): 76", "diagnosis: AD", "AD", "76", "male", "AD" ], [ "176", "GSM3896109", "middle_temporal_gyrus_AD_174_05-25", "Sex: female", "expired_age (years): 94", "diagnosis: AD", "AD", "94", "female", "AD" ], [ "177", "GSM3896110", "middle_temporal_gyrus_AD_175_98-12", "Sex: male", "expired_age (years): 84", "diagnosis: AD", "AD", "84", "male", "AD" ], [ "178", "GSM3896111", "middle_temporal_gyrus_AD_185_05-19", "Sex: female", "expired_age (years): 75", "diagnosis: AD", "AD", "75", "female", "AD" ], [ "179", "GSM3896116", "middle_temporal_gyrus_AD_190_99-24", "Sex: male", "expired_age (years): 88", "diagnosis: AD", "AD", "88", "male", "AD" ], [ "180", "GSM3896117", "middle_temporal_gyrus_AD_191_07-02", "Sex: female", "expired_age (years): 87", "diagnosis: AD", "AD", "87", "female", "AD" ], [ "181", "GSM3896118", "middle_temporal_gyrus_AD_192_03-19", "Sex: female", "expired_age (years): 77", "diagnosis: AD", "AD", "77", "female", "AD" ], [ "182", "GSM3896119", "middle_temporal_gyrus_AD_193_01-33", "Sex: male", "expired_age (years): 93", "diagnosis: AD", "AD", "93", "male", "AD" ], [ "183", "GSM3896120", "middle_temporal_gyrus_AD_194_05-57", "Sex: female", "expired_age (years): 97", "diagnosis: AD", "AD", "97", "female", "AD" ], [ "184", "GSM3896121", "middle_temporal_gyrus_AD_195_08-59", "Sex: male", "expired_age (years): 89", "diagnosis: AD", "AD", "89", "male", "AD" ], [ "185", "GSM3896122", "middle_temporal_gyrus_AD_196_99-06", "Sex: male", "expired_age (years): 88", "diagnosis: AD", "AD", "88", "male", "AD" ], [ "186", "GSM3896123", "middle_temporal_gyrus_AD_197_00-47", "Sex: male", "expired_age (years): 73", "diagnosis: AD", "AD", "73", "male", "AD" ], [ "187", "GSM3896124", "middle_temporal_gyrus_AD_198_01-13", "Sex: female", "expired_age (years): 91", "diagnosis: AD", "AD", "91", "female", "AD" ], [ "188", "GSM3896125", "middle_temporal_gyrus_AD_199_98-18", "Sex: female", "expired_age (years): 91", "diagnosis: AD", "AD", "91", "female", "AD" ], [ "189", "GSM3896127", "middle_temporal_gyrus_AD_176_96-04", "Sex: male", "expired_age (years): 89", "diagnosis: AD", "AD", "89", "male", "AD" ], [ "190", "GSM3896128", "middle_temporal_gyrus_AD_177_97-39", "Sex: female", "expired_age (years): 78", "diagnosis: AD", "AD", "78", "female", "AD" ], [ "191", "GSM3896129", "middle_temporal_gyrus_AD_178_97-48", "Sex: female", "expired_age (years): 90+", "diagnosis: AD", "AD", "90+", "female", "AD" ], [ "192", "GSM3896130", "middle_temporal_gyrus_AD_179_98-07", "Sex: male", "expired_age (years): 85", "diagnosis: AD", "AD", "85", "male", "AD" ], [ "193", "GSM3896131", "middle_temporal_gyrus_AD_180_96-21", "Sex: female", "expired_age (years): 85", "diagnosis: AD", "AD", "85", "female", "AD" ], [ "194", "GSM3896132", "middle_temporal_gyrus_AD_181_98-10", "Sex: male", "expired_age (years): 82", "diagnosis: AD", "AD", "82", "male", "AD" ], [ "195", "GSM3896133", "middle_temporal_gyrus_AD_182_95-31", "Sex: male", "expired_age (years): 82", "diagnosis: AD", "AD", "82", "male", "AD" ] ];
var svgObjectNames   = [ "pca", "dens" ];

var cssText = ["stroke-width:1; stroke-opacity:0.4",
               "stroke-width:3; stroke-opacity:1" ];

// Global variables - these are set up below by 'reportinit'
var tables;             // array of all the associated ('tooltips') tables on the page
var checkboxes;         // the checkboxes
var ssrules;


function reportinit() 
{
 
    var a, i, status;

    /*--------find checkboxes and set them to start values------*/
    checkboxes = document.getElementsByName("ReportObjectCheckBoxes");
    if(checkboxes.length != highlightInitial.length)
	throw new Error("checkboxes.length=" + checkboxes.length + "  !=  "
                        + " highlightInitial.length="+ highlightInitial.length);
    
    /*--------find associated tables and cache their locations------*/
    tables = new Array(svgObjectNames.length);
    for(i=0; i<tables.length; i++) 
    {
        tables[i] = safeGetElementById("Tab:"+svgObjectNames[i]);
    }

    /*------- style sheet rules ---------*/
    var ss = document.styleSheets[0];
    ssrules = ss.cssRules ? ss.cssRules : ss.rules; 

    /*------- checkboxes[a] is (expected to be) of class HTMLInputElement ---*/
    for(a=0; a<checkboxes.length; a++)
    {
	checkboxes[a].checked = highlightInitial[a];
        status = checkboxes[a].checked; 
        setReportObj(a+1, status, false);
    }

}


function safeGetElementById(id)
{
    res = document.getElementById(id);
    if(res == null)
        throw new Error("Id '"+ id + "' not found.");
    return(res)
}

/*------------------------------------------------------------
   Highlighting of Report Objects 
 ---------------------------------------------------------------*/
function setReportObj(reportObjId, status, doTable)
{
    var i, j, plotObjIds, selector;

    if(doTable) {
	for(i=0; i<svgObjectNames.length; i++) {
	    showTipTable(i, reportObjId);
	} 
    }

    /* This works in Chrome 10, ssrules will be null; we use getElementsByClassName and loop over them */
    if(ssrules == null) {
	elements = document.getElementsByClassName("aqm" + reportObjId); 
	for(i=0; i<elements.length; i++) {
	    elements[i].style.cssText = cssText[0+status];
	}
    } else {
    /* This works in Firefox 4 */
    for(i=0; i<ssrules.length; i++) {
        if (ssrules[i].selectorText == (".aqm" + reportObjId)) {
		ssrules[i].style.cssText = cssText[0+status];
		break;
	    }
	}
    }

}

/*------------------------------------------------------------
   Display of the Metadata Table
  ------------------------------------------------------------*/
function showTipTable(tableIndex, reportObjId)
{
    var rows = tables[tableIndex].rows;
    var a = reportObjId - 1;

    if(rows.length != arrayMetadata[a].length)
	throw new Error("rows.length=" + rows.length+"  !=  arrayMetadata[array].length=" + arrayMetadata[a].length);

    for(i=0; i<rows.length; i++) 
 	rows[i].cells[1].innerHTML = arrayMetadata[a][i];
}

function hideTipTable(tableIndex)
{
    var rows = tables[tableIndex].rows;

    for(i=0; i<rows.length; i++) 
 	rows[i].cells[1].innerHTML = "";
}


/*------------------------------------------------------------
  From module 'name' (e.g. 'density'), find numeric index in the 
  'svgObjectNames' array.
  ------------------------------------------------------------*/
function getIndexFromName(name) 
{
    var i;
    for(i=0; i<svgObjectNames.length; i++)
        if(svgObjectNames[i] == name)
	    return i;

    throw new Error("Did not find '" + name + "'.");
}


/*------------------------------------------------------------
  SVG plot object callbacks
  ------------------------------------------------------------*/
function plotObjRespond(what, reportObjId, name)
{

    var a, i, status;

    switch(what) {
    case "show":
	i = getIndexFromName(name);
	showTipTable(i, reportObjId);
	break;
    case "hide":
	i = getIndexFromName(name);
	hideTipTable(i);
	break;
    case "click":
        a = reportObjId - 1;
	status = !checkboxes[a].checked;
	checkboxes[a].checked = status;
	setReportObj(reportObjId, status, true);
	break;
    default:
	throw new Error("Invalid 'what': "+what)
    }
}

/*------------------------------------------------------------
  checkboxes 'onchange' event
------------------------------------------------------------*/
function checkboxEvent(reportObjId)
{
    var a = reportObjId - 1;
    var status = checkboxes[a].checked;
    setReportObj(reportObjId, status, true);
}


/*------------------------------------------------------------
  toggle visibility
------------------------------------------------------------*/
function toggle(id){
  var head = safeGetElementById(id + "-h");
  var body = safeGetElementById(id + "-b");
  var hdtxt = head.innerHTML;
  var dsp;
  switch(body.style.display){
    case 'none':
      dsp = 'block';
      hdtxt = '-' + hdtxt.substr(1);
      break;
    case 'block':
      dsp = 'none';
      hdtxt = '+' + hdtxt.substr(1);
      break;
  }  
  body.style.display = dsp;
  head.innerHTML = hdtxt;
}
