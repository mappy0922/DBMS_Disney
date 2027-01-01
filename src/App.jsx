import { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";
import massimoImage from "../massimo_fc_luca_t_ca293cf6.jpeg";
import lucaImage from "../luca_fc_luca_t_4323c43a.jpeg";
import machiavelliImage from "../machiavelli_fc_luca_t_2e954c30.jpeg";
import albertoImage from "../alberto_fc_luca_t_9b7e0364.jpeg";
import giuliaImage from "../giulia_fc_luca_t_46627157.jpeg";
import arloImage from "../12450_12540_12525_12392_23569_24180_65372_12450_12540_1_92486c81.jpeg";
import spotImage from "../12450_12540_12525_12392_23569_24180_65372_12473_12509_1_50e33160.jpeg";
import nashImage from "../12450_12540_12525_12392_23569_24180_65372_12490_12483_1_86e0bb78.jpeg";
import buckImage from "../12450_12540_12525_12392_23569_24180_65372_12496_12483_1_caae05c3.jpeg";
import papaImage from "../12450_12540_12525_12392_23569_24180_65372_12497_12497_4824fb54.jpeg";
import butchImage from "../12450_12540_12525_12392_23569_24180_65372_12502_12483_1_b1e09bfe.jpeg";
import mamaImage from "../12450_12540_12525_12392_23569_24180_65372_12510_12510_7b43103a.jpeg";
import ramseyImage from "../12450_12540_12525_12392_23569_24180_65372_12521_12512_1_4e69ea92.jpeg";
import libbyImage from "../12450_12540_12525_12392_23569_24180_65372_12522_12499_1_cc8a051f.jpeg";
import underminerImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_3b37e6a0.jpeg";
import screenslaverImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_19a5c853.jpeg";
import frozoneImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_1677b0de.jpeg";
import helenImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_11cdf56f.jpeg";
import dashImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_8cc14693.jpeg";
import violetImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_6e65c6f2.jpeg";
import bobImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_611dfeb1.jpeg";
import ednaImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_f9424346.jpeg";
import jackJackImage from "../12452_12531_12463_12524_12487_12451_12502_12523_12539_1_9024b4a9.jpeg";
import syndromeImage from "../images.webp";
import mirageImage from "../images.jpg";
import huffImage from "../ダウンロード.jpg";
import bingBongImage from "../12452_12531_12469_12452_12489_12539_12504_12483_12489_6_5d8b07f0.jpeg";
import joyImage from "../12452_12531_12469_12452_12489_12539_12504_12483_12489_6_294b28a0.jpeg";
import disgustImage from "../12452_12531_12469_12452_12489_12539_12504_12483_12489_6_0e6f16bf.jpeg";
import fearImage from "../12452_12531_12469_12452_12489_12539_12504_12483_12489_6_f07b0c98.jpeg";
import sadnessImage from "../12452_12531_12469_12452_12489_12539_12504_12483_12489_6_d421b6c3.jpeg";
import jillImage from "../jiru.jpg";
import billImage from "../biru.jpg";
import breeImage from "../buri.jpg";
import bloofyImage from "../bulufi.jpg";
import pouchyImage from "../poti.jpg";
import lanceImage from "../ransu.jpg";
import coachRobertsImage from "../robatu.jpg";
import ercoleImage from "../elcore.jpg";
import guidoImage from "../guido.png";
import danielaImage from "../daniera.webp";
import ciccioImage from "../tityo.webp";
import lorenzoImage from "../rorentho.jpg";
import thunderclapImage from "../inazumadogan.jpg";
import petCollectorImage from "../pettokorekuta.jpg";
import carlImage from "../carl_fc_up_t_89aae464.jpeg";
import russellImage from "../russell_fc_up_t_64ac272a.jpeg";
import dugImage from "../dug_fc_up_t_9681ac85.jpeg";
import ellieImage from "../ellie_fc_up_t_9d4125b9.jpeg";
import charlesImage from "../charles_fc_up_t_b50f6043.jpeg";
import kevinImage from "../kevin_fc_up_t_6c72c41c.jpeg";
import alphaImage from "../alpha.jpg";
import youngEllieImage from "../eri_child.webp";
import youngCarlImage from "../karu_child.jpg";
import gammaImage from "../gannma.png";
import tomImage from "../tomu.jpg";
import betaImage from "../beta.png";
import mcqueenImage from "../lightning-mcqueen_fc_cars_t_966e6979.jpeg";
import materImage from "../mater_fc_cars_t_39b9b2a0.jpeg";
import sallyImage from "../sally_fc_cars_t_3b5d951a.jpeg";
import docHudsonImage from "../doc-hudson_fc_cars_t_7fbd07c0.jpeg";
import fillmoreImage from "../fillmore_fc_cars_t_9a7670a9.jpeg";
import ramoneImage from "../ramone_fc_cars_t_ba38e93d.jpeg";
import finnImage from "../finn_fc_cars2_t_eb42ab90.jpeg";
import holleyImage from "../holley_fc_cars2_t_df41da06.jpeg";
import francescoImage from "../francesco_fc_cars2_t_90695d42.jpeg";
import professorZImage from "../professor-z_fc_cars2_t_4d95d573.jpeg";
import luigiImage from "../12459_12540_12474_65295_12463_12525_12473_12525_12540_1_6a1fdfaf.jpeg";
import cruzImage from "../12459_12540_12474_65295_12463_12525_12473_12525_12540_1_d7959507.jpeg";
import carsGuidoImage from "../12459_12540_12474_65295_12463_12525_12473_12525_12540_1_507f778a.jpeg";
import smokeyImage from "../12459_12540_12474_65295_12463_12525_12473_12525_12540_1_e734d309.jpeg";
import jacksonStormImage from "../12459_12540_12474_65295_12463_12525_12473_12525_12540_1_76e2ca78.jpeg";
import kingImage from "../king.jpg";
import sargeImage from "../saji.jpg";
import sheriffImage from "../sherif.jpg";
import sterlingImage from "../staring.jpg";
import dustyImage from "../dasuthi.jpg";
import darrellCartripImage from "../dareru.jpg";
import chickHicksImage from "../tikku.jpg";
import natalieCertainImage from "../natari.jpg";
import floImage from "../furo.jpg";
import bobCutlassImage from "../bob.jpg";
import milesAxelrodImage from "../mairuzu.jpg";
import mackImage from "../makku.png";
import missFritterImage from "../misu.jpg";
import redImage from "../red.jpg";
import wallEImage from "../wall-e_fc_wall-e_t_3a34847c.jpeg";
import eveImage from "../eve_fc_wall-e_t_c717cb54.jpeg";
import moImage from "../m-o_fc_wall-e_t_752a8b4e.jpeg";
import captainImage from "../captain_fc_wall-e_t_68fd1649.jpeg";
import autoImage from "../auto_fc_wall-e_t_5ad81f48.jpeg";
import johnImage from "../jon.jpg";
import maryImage from "../meary.jpg";
import bnlChairmanImage from "../theory-shelby-forthright-is-actually-a-good-guy-v0-t0v5y1lxww2e1.webp";
import rileyImage from "../12452_12531_12469_12452_12489_12539_12504_12483_12489_6_8c1f5319.jpeg";
import angerImage from "../12452_12531_12469_12452_12489_12539_12504_12483_12489_6_94cba8a3.jpeg";
import anxietyImage from "../thumb_insidehead2_chara_anxiety_b7bc17ff.jpeg";
import embarrassmentImage from "../thumb_insidehead2_chara_embarassment_09993d83.jpeg";
import ennuiImage from "../thumb_insidehead2_chara_ennui_19690bdf.jpeg";
import envyImage from "../thumb_insidehead2_chara_envy_6c461524.jpeg";
import valImage from "../oltis.jpg";
import graceImage from "../gureisu.jpg";
import soulJoeImage from "../joe_fc_soul_t_acf5fbad.jpeg";
import soul22Image from "../22_fc_soul_t_5d573838.jpeg";
import soulCounselorsImage from "../counselors_fc_soul_t_d097a578.jpeg";
import soulDorotheaImage from "../dorothea_fc_soul_t_07412f72.jpeg";
import soulLibbaImage from "../libba_fc_soul_t_0ed37727.jpeg";
import soulCurlyImage from "../curly.jpg";
import soulConnieImage from "../koni.jpg";
import soulStreetMusicianImage from "../streetmusian.png";
import soulDezImage from "../dezu.jpg";
import soulTerryImage from "../teri.jpg";
import soulPaulImage from "../poru.webp";
import soulMoonwindImage from "../moonwind.jpg";
import soulMelbaImage from "../meruba.png";
import soulDoctorImage from "../isi.png";
import toyLotsoImage from "../12461_12515_12521_thumb_12525_12483_12484_12457_2e4d5e94.jpeg";
import toyArmyMenImage from "../12461_12515_12521_thumb_12463_12441_12522_12540_12531_1_ba57ff2c.jpeg";
import toyBullseyeImage from "../12461_12515_12521_thumb_12501_12441_12523_12473_12441_1_d5d30fc1.jpeg";
import toyHammImage from "../12461_12515_12521_thumb_12495_12512_f6662f9f.jpeg";
import toyRexImage from "../12461_12515_12521_thumb_12524_12483_12463_12473_7f878088.jpeg";
import toyAlienImage from "../12461_12515_12521_thumb_12456_12452_12522_12450_12531_183a21bd.jpeg";
import toyJessieImage from "../12461_12515_12521_thumb_12471_12441_12455_12471_12540_639fc376.jpeg";
import toyDukeCaboomImage from "../12461_12515_12521_thumb_12486_12441_12517_12540_12463_1_ce1da6af.jpeg";
import toyGabbyImage from "../12461_12515_12521_thumb_12461_12441_12515_12498_12441_1_a2ab63de.jpeg";
import toyGiggleImage from "../12461_12515_12521_thumb_12461_12441_12463_12441_12523_1_fbe5b53a.jpeg";
import toyForkyImage from "../12461_12515_12521_thumb_12501_12457_12540_12461_12540_4fd57997.jpeg";
import toyBuzzImage from "../12461_12515_12521_thumb_12495_12441_12473_12441_12539_1_08f8b630.jpeg";
import toyBoPeepImage from "../12461_12515_12521_thumb_12507_12441_12540_12539_12498_1_b2839ff5.jpeg";
import toyWoodyImage from "../12461_12515_12521_thumb_12454_12483_12486_12441_12451_69c8f433.jpeg";
import toyFiveBlazeImage from "../thumb_toy5_chara_blaze_af9e3d44.jpeg";
import toyFiveSnappyImage from "../thumb_toy5_chara_snappy_b44bdde7.jpeg";
import toyFiveAtlasImage from "../thumb_toy5_chara_atlas_01-1_08d19efd.jpeg";
import toyFiveSmartyPantsImage from "../thumb_toy5_chara_smartypants_958cca55.jpeg";
import toyFiveLilyPadImage from "../thumb_toy5_chara_lilypad_f8b9b862.jpeg";
import toyFiveBonnieImage from "../thumb_toy5_chara_bonnie_395a32de.jpeg";
import toyFiveKarenBeverlyImage from "../karen.png";
import toyFiveCombatCarlImage from "../konbatto.jpg";
import toyFiveDollyImage from "../dori.jpg";
import toyFiveTrixieImage from "../torikusi.png";
import toyFiveButtercupImage from "../batakappu.png";
import toyFiveMrPricklepantsImage from "../mr.purikkurupantu.png";
import lightyearAlishaImage from "../12461_12515_12521_thumb_12496_12474_12539_12521_12452_1_8dfcd9b7.jpeg";
import lightyearDarbyImage from "../12461_12515_12521_thumb_12496_12474_12539_12521_12452_1_153b70d1.jpeg";
import lightyearMoImage from "../12461_12515_12521_thumb_12496_12474_12539_12521_12452_1_c69e88e5.jpeg";
import lightyearIzzyImage from "../12461_12515_12521_thumb_12496_12474_12539_12521_12452_1_6b0ac3c9.jpeg";
import lightyearSoxImage from "../12461_12515_12521_thumb_12496_12474_12539_12521_12452_1_17933286.jpeg";
import lightyearBurnsideImage from "../bansaido.jpg";
import lightyearIvanImage from "../ivan.jpg";
import lightyearZurgImage from "../zagu.png";
import nemoImage from "../nemo_fc_finding-nemo_t_9c043da7.jpeg";
import marlinImage from "../marlin_fc_finding-nemo_t_b178ffce.jpeg";
import doryNemoImage from "../dory_fc_finding-nemo_t_113f5503.jpeg";
import crushNemoImage from "../crush_fc_finding-nemo_t_1a0ac0e5.jpeg";
import squirtNemoImage from "../squirt_fc_finding-nemo_t_fef05f7f.jpeg";
import bruceNemoImage from "../bruce_fc_finding-nemo_t_584d3894.jpeg";
import anchorNemoImage from "../anchor_fc_finding-nemo_t_7a0678b1.jpeg";
import chumNemoImage from "../chum_fc_finding-nemo_t_cbcea82c.jpeg";
import nigelNemoImage from "../nigel_fc_finding-nemo_t_0d03cc37.jpeg";
import bloatNemoImage from "../bloat_fc_finding-nemo_t_d967971e.jpeg";
import bubblesNemoImage from "../bubbles_fc_finding-nemo_t_9014efc4.jpeg";
import gillNemoImage from "../gill_fc_finding-nemo_t_989fe1c7.jpeg";
import debNemoImage from "../deb_fc_finding-nemo_t_671d7e83.jpeg";
import gurgleNemoImage from "../gurgle_fc_finding-nemo_t_9a685800.jpeg";
import jacquesNemoImage from "../jacque_fc_finding-nemo_t_28536299.jpeg";
import peachNemoImage from "../peach_fc_finding-nemo_t_0a79ac41.jpeg";
import pearlNemoImage from "../pearl_fc_finding-nemo_t_b27f7476.jpeg";
import sheldonNemoImage from "../sheldon_fc_finding-nemo_t_9ba66849.jpeg";
import tadNemoImage from "../tad_fc_finding-nemo_t_14247167.jpeg";
import ottersDoryImage from "../12501_12449_12452_12531_12487_12451_12531_12464_12539_1_7f3bfd6c.jpeg";
import beckyDoryImage from "../12501_12449_12452_12531_12487_12451_12531_12464_12539_1_97dfd119.jpeg";
import rayDoryImage from "../12501_12449_12452_12531_12487_12451_12531_12464_12539_1_2e392e3b.jpeg";
import baileyDoryImage from "../12501_12449_12452_12531_12487_12451_12531_12464_12539_1_3f707732.jpeg";
import destinyDoryImage from "../12501_12449_12452_12531_12487_12451_12531_12464_12539_1_a8683315.jpeg";
import hankDoryImage from "../12501_12449_12452_12531_12487_12451_12531_12464_12539_1_eefff995.jpeg";
import flukeDoryImage from "../fruku.png";
import rudderDoryImage from "../rada.png";
import coralNemoImage from "../koraru.jpg";
import ternNemoImage from "../ajisasi.jpg";
import swordfishNemoImage from "../mekajiki.jpg";
import motherFishNemoImage from "../mother.jpg";
import babyDoryImage from "../babydori.jpg";
import toyAndyImage from "../andi.jpg";
import toySlinkyDogImage from "../surinki.jpg";
import toyDuckyImage from "../dakki.png";
import toyBunnyImage from "../bani.png";
import toyMrPotatoHeadImage from "../mr_poteto.jpg";
import toyMrsPotatoHeadImage from "../ms_poteto.jpg";
import elioImage from "../thumb_elio_chara_elio_ab39956a.jpeg";
import glordonImage from "../thumb_elio_chara_glordon_d62c5662.jpeg";
import olgaElioImage from "../thumb_elio_chara_olga_32bb3f38.jpeg";
import grigonImage from "../thumb_elio_chara_grigon_94280f69.jpeg";
import oooooImage from "../thumb_elio_chara_ooooo_d10bafd9.jpeg";
import melmacImage from "../thumb_elio_chara_melmac_40f2da98.jpeg";
import auvaImage from "../thumb_elio_chara_auva_4ff8600c.jpeg";
import helixElioImage from "../thumb_elio_chara_helix_6ac6b409.jpeg";
import questaImage from "../thumb_elio_chara_questa_8b3917be.jpeg";
import tegmenImage from "../thumb_elio_chara_tegmen_e9d7e80d.jpeg";
import universalUsersManualImage from "../thumb_elio_chara_universal_users_manual_c32c70d7.jpeg";
import emberImage from "../thumb_my-element_chara_ember_re_92b8e999.jpeg";
import wadeImage from "../thumb_my-element_chara_wade_re_93c756bf.jpeg";
import galeImage from "../thumb_my-element_chara_gale_re_a4b4f5d6.jpeg";
import fernImage from "../thumb_my-element_chara_fern_re_64004698.jpeg";
import cinderImage from "../sinda.png";
import bernieImage from "../ba_ni.png";
import clodImage from "../kuroddo.jpg";
import alanElementImage from "../aran.jpg";
import haroldImage from "../harorudo.jpg";
import brookImage from "../burukku.jpg";
import lakeImage from "../reiku.jpg";
import meridaImage from "../merida_fc_brave_t_1bc0efcf.jpeg";
import angusBraveImage from "../angus_fc_brave_t_b47fbe28.jpeg";
import fergusImage from "../fergus_fc_brave_t_2e44d4a1.jpeg";
import elinorImage from "../elinor_fc_brave_t_0afd743d.jpeg";
import grandmotherBraveImage from "../grandmother.jpg";
import dinwallBraveImage from "../dhinwhoru.jpg";
import macguffinBraveImage from "../makugafin.jpg";
import mcintoshBraveImage from "../makkintossyu.jpg";
import braveTripletsImage from "../harris-hubert-hamish_fc_brave_t_834f0f49.jpeg";
import sulleyMonstersImage from "../sullivan_fc_monsters-inc_t_d5c95871.jpeg";
import mikeMonstersImage from "../mike_fc_monsters-inc_t_5bd3f8f7.jpeg";
import booMonstersImage from "../boo_fc_monsters-inc_t_cefce581.jpeg";
import randallMonstersImage from "../randall_fc_monsters-inc_t_aa4b3453.jpeg";
import celiaMonstersImage from "../celia_fc_monsters-inc_t_b15049ed.jpeg";
import rozMonstersImage from "../roz_fc_monsters-inc_t_a6d4c5ad.jpeg";
import yetiMonstersImage from "../yeti_fc_monsters-inc_t_9b65319d.jpeg";
import waternooseMonstersImage from "../waternoosu.jpg";
import smittyMonstersImage from "../sumithi.png";
import needlemanMonstersImage from "../nidoruman.png";
import fungusMonstersImage from "../fangasu.png";
import squishyMonstersUniversityImage from "../squishy_fc_monsters-university_t_bc18008f.jpeg";
import donMonstersUniversityImage from "../don_fc_monsters-university_t_8265d76a.jpeg";
import terriTerryMonstersUniversityImage from "../terri-and-terry_fc_monsters-university_t_45f2fa16.jpeg";
import artMonstersUniversityImage from "../art_fc_monsters-university_t_693e0b07.jpeg";
import squibblesMonstersUniversityImage from "../mrs-squibbles_fc_monsters-university_t_fd2f7e1d.jpeg";
import hardscrabbleMonstersUniversityImage from "../hardscrabble_fc_monsters-university_t_7e955524.jpeg";
import gravesMonstersUniversityImage from "../gurebusu.jpg";
import johnnyMonstersUniversityImage from "../joni.jpg";
import cocoMamaImage from "../12522_12513_12531_12496_12540_12539_12511_12540_65372_1_ced408dc.jpeg";
import cocoAbuelitaImage from "../12522_12513_12531_12496_12540_12539_12511_12540_65372_1_73cecc74.jpeg";
import cocoDanteImage from "../12522_12513_12531_12496_12540_12539_12511_12540_65372_1_e0ec88c3.jpeg";
import cocoImeldaImage from "../12522_12513_12531_12496_12540_12539_12511_12540_65372_1_3ff31760.jpeg";
import cocoErnestoImage from "../12522_12513_12531_12496_12540_12539_12511_12540_65372_1_47e46015.jpeg";
import cocoHectorImage from "../12522_12513_12531_12496_12540_12539_12511_12540_65372_1_a64d0f71.jpeg";
import cocoMiguelImage from "../12522_12513_12531_12496_12540_12539_12511_12540_65372_1_cbcd531f.jpeg";
import oscarFelipeImage from "../osukaru＆feripe.jpg";
import fatherCocoImage from "../father.jpg";
import papaJulioImage from "../papafurio.jpg";
import fridaCocoImage from "../furida.jpg";
import pepitaCocoImage from "../pepita.jpg";
import plazaMariachiCocoImage from "../mariatti.jpg";
import gustavoCocoImage from "../gustavo.jpg";
import clerkCocoImage from "../jimukan.jpg";
import remyRatatouilleImage from "../remy_fc_ratatouille_t_2a45cf9a.jpeg";
import linguiniRatatouilleImage from "../linguini_fc_ratatouille_t_3e6460dd.jpeg";
import coletteRatatouilleImage from "../colette_fc_ratatouille_t_f29cfca5.jpeg";
import emileRatatouilleImage from "../emile_fc_ratatouille_t_f94799b7.jpeg";
import skinnerRatatouilleImage from "../skinner_fc_ratatouille_t_37b2319e.jpeg";
import gusteauRatatouilleImage from "../gusteau_fc_ratatouille_t_f599be2b.jpeg";
import egoRatatouilleImage from "../ego_fc_ratatouille_t_e6d0c33d.jpeg";
import djangoRatatouilleImage from "../janngo.jpg";
import mabelBeaverImage from "../thumb_beaver_chara_mabel_01_46b94ef1.jpeg";
import kingGeorgeBeaverImage from "../thumb_beaver_chara_king-george_01_9484f334.jpeg";
import loafBeaverImage from "../thumb_beaver_chara_loaf_01_0499c827.jpeg";
import jerryBeaverImage from "../thumb_beaver_chara_jerry_3f309554.jpeg";
import ellenBeaverImage from "../thumb_beaver_chara_ellen_388d56d9.jpeg";
import tomBeaverImage from "../thumb_beaver_chara_tom_35a2e3c9.jpeg";
import meilinTurningRedImage from "../meilin_fc_turning-red_t_0de8df2d.jpeg";
import mingTurningRedImage from "../ming_fc_turning-red_t_7c9f3efa.jpeg";
import miriamTurningRedImage from "../miriam_fc_turning-red_t_9cf791c6.jpeg";
import priyaTurningRedImage from "../priya_fc_turning-red_t_32f553b5.jpeg";
import abbyTurningRedImage from "../abby_fc_turning-red_t_c3f0f5d7.jpeg";
import jinTurningRedImage from "../jin_fc_turning-red_t_188f3c74.jpeg";
import fourTownTurningRedImage from "../four-town_fc_turning-red_t_50cc602f.jpeg";
import tylerTurningRedImage from "../taira.jpg";
import devonTurningRedImage from "../devon.jpg";
import meiGrandmotherTurningRedImage from "../mei_grandmother.jpg";
import manticoreOnwardImage from "../65298_20998_12398_65297_12398_39764_27861_65372_12510_1_dec5689e.jpeg";
import blazeyOnwardImage from "../65298_20998_12398_65297_12398_39764_27861_65372_12502_1_e833173c.jpeg";
import wildenOnwardImage from "../65298_20998_12398_65297_12398_39764_27861_65372_12454_1_09e60a6e.jpeg";
import laurelOnwardImage from "../65298_20998_12398_65297_12398_39764_27861_65372_12525_1_a0a19070.jpeg";
import barleyOnwardImage from "../65298_20998_12398_65297_12398_39764_27861_65372_12496_1_feb92aee.jpeg";
import ianOnwardImage from "../65298_20998_12398_65297_12398_39764_27861_65372_12452_1_b2665000.jpeg";
import averOnwardImage from "../averu.jpg";
import guxtonOnwardImage from "../gakusuton.jpg";
import grecklinOnwardImage from "../gurekkurin.jpg";
import goreOnwardImage from "../goa.jpg";
import coltOnwardImage from "../koruto.jpg";
import specterOnwardImage from "../supekuta.jpg";
import dewdropOnwardImage from "../dhudoroppu.jpg";
import fenwickOnwardImage from "../fenwikku.jpg";
import insectQueenBeaverImage from "../thumb_beaver_chara_insect-queen_5b70ab9c.jpeg";
import dianeBeaverImage from "../thumb_beaver_chara_diane_65aeb537.jpeg";
import birdKingBeaverImage from "../thumb_beaver_chara_bird-king_528d094a.jpeg";
import fishQueenBeaverImage from "../thumb_beaver_chara_fish-queen_bbce4105.jpeg";
import reptileQueensBeaverImage from "../thumb_beaver_chara_reptile-queens_781cc2ff.jpeg";
import amphibianKingBeaverImage from "../thumb_beaver_chara_amphibian-king_7545e48e.jpeg";
import insectPrinceBeaverImage from "../thumb_beaver_chara_insect-prince_d25d2a87.jpeg";

const characterImages = {
  "フルーク": flukeDoryImage,
  "ラダー": rudderDoryImage,
  "コーラル": coralNemoImage,
  "アジサシ": ternNemoImage,
  "メカジキ": swordfishNemoImage,
  "大口魚の母": motherFishNemoImage,
  "ベビー・ドリー": babyDoryImage,
  "ラッコたち": ottersDoryImage,
  "ベッキー": beckyDoryImage,
  "エイ先生": rayDoryImage,
  "ベイリー": baileyDoryImage,
  "デスティニー": destinyDoryImage,
  "ハンク": hankDoryImage,
  "ニモ": nemoImage,
  "マーリン": marlinImage,
  "ドリー": doryNemoImage,
  "クラッシュ": crushNemoImage,
  "スクワート": squirtNemoImage,
  "ブルース": bruceNemoImage,
  "アンカー": anchorNemoImage,
  "チャム": chumNemoImage,
  "ナイジェル": nigelNemoImage,
  "ブロート": bloatNemoImage,
  "バブルス": bubblesNemoImage,
  "ギル": gillNemoImage,
  "デブ": debNemoImage,
  "デブ＆フロー": debNemoImage,
  "ガーグル": gurgleNemoImage,
  "ジャック": jacquesNemoImage,
  "ピーチ": peachNemoImage,
  "パール": pearlNemoImage,
  "シェルドン": sheldonNemoImage,
  "タッド": tadNemoImage,
  "アリーシャ・ホーソーン": lightyearAlishaImage,
  "バーンサイド司令官": lightyearBurnsideImage,
  "アイヴァン": lightyearIvanImage,
  "ザーグ": lightyearZurgImage,
  "ダービー": lightyearDarbyImage,
  "イジー・ホーソーン": lightyearIzzyImage,
  "ソックス": lightyearSoxImage,
  "カレン・ビバリー": toyFiveKarenBeverlyImage,
  "コンバット・カール": toyFiveCombatCarlImage,
  "ドーリー": toyFiveDollyImage,
  "トリクシー": toyFiveTrixieImage,
  "バターカップ": toyFiveButtercupImage,
  "ミスター・プリックルパンツ": toyFiveMrPricklepantsImage,
  "ロッツォ": toyLotsoImage,
  "グリーンアーミーメン": toyArmyMenImage,
  "ブルズアイ": toyBullseyeImage,
  "ハム": toyHammImage,
  "レックス": toyRexImage,
  "エイリアン": toyAlienImage,
  "ジェシー": toyJessieImage,
  "デューク・カブーン": toyDukeCaboomImage,
  "ギャビー・ギャビー": toyGabbyImage,
  "ギグル・マクディンプルズ": toyGiggleImage,
  "フォーキー": toyForkyImage,
  "バズ・ライトイヤー": toyBuzzImage,
  "ボー・ピープ": toyBoPeepImage,
  "ウッディ": toyWoodyImage,
  "スナッピー": toyFiveSnappyImage,
  "アトラス": toyFiveAtlasImage,
  "スマーティー・パンツ": toyFiveSmartyPantsImage,
  "リリーパッド": toyFiveLilyPadImage,
  "ボニー": toyFiveBonnieImage,
  "アンディ": toyAndyImage,
  "スリンキー・ドッグ": toySlinkyDogImage,
  "ダッキー": toyDuckyImage,
  "バニー": toyBunnyImage,
  "ミスター・ポテトヘッド": toyMrPotatoHeadImage,
  "ミセス・ポテトヘッド": toyMrsPotatoHeadImage,
  "ビンボン": bingBongImage,
  "ヨロコビ": joyImage,
  "ムカムカ": disgustImage,
  "ビビリ": fearImage,
  "カナシミ": sadnessImage,
  "ライリー": rileyImage,
  "ジル": jillImage,
  "ビル": billImage,
  "ブリー": breeImage,
  "ブルーフィー": bloofyImage,
  "ポーチー": pouchyImage,
  "ランス": lanceImage,
  "ロバーツコーチ": coachRobertsImage,
  "エルコレ": ercoleImage,
  "グイド": guidoImage,
  "ダニエラ": danielaImage,
  "チッチョ": ciccioImage,
  "ロレンツォ": lorenzoImage,
  "イナズマドカン": thunderclapImage,
  "ペット・コレクター": petCollectorImage,
  "カール・フレドリクセン": carlImage,
  "ラッセル": russellImage,
  "ダグ": dugImage,
  "エリー": ellieImage,
  "エリー・フレドリクセン": ellieImage,
  "チャールズ・マンツ": charlesImage,
  "ケヴィン": kevinImage,
  "アルファ": alphaImage,
  "エリー（子供時代）": youngEllieImage,
  "カール（少年時代）": youngCarlImage,
  "ガンマ": gammaImage,
  "ベータ": betaImage,
  "ライトニング・マックィーン": mcqueenImage,
  "メーター": materImage,
  "サリー・カレーラ": sallyImage,
  "クルーズ・ラミレス": cruzImage,
  "ルイジ": luigiImage,
  "スモーキー": smokeyImage,
  "ジャクソン・ストーム": jacksonStormImage,
  "キング": kingImage,
  "サージ": sargeImage,
  "シェリフ": sheriffImage,
  "スターリング": sterlingImage,
  "ダスティ": dustyImage,
  "ダレル・カートリップ": darrellCartripImage,
  "チック・ヒックス": chickHicksImage,
  "ナタリー・サートゥン": natalieCertainImage,
  "フロー": floImage,
  "ボブ・カトラス": bobCutlassImage,
  "マイルズ・アクセルロッド": milesAxelrodImage,
  "マック": mackImage,
  "ミス・フリッター": missFritterImage,
  "レッド": redImage,
  "エリオ": elioImage,
  "グロードン": glordonImage,
  "オルガ": olgaElioImage,
  "グライゴン": grigonImage,
  "ウゥゥゥゥ": oooooImage,
  "メルマック": melmacImage,
  "オーヴァ": auvaImage,
  "ヘリックス": helixElioImage,
  "クエスタ": questaImage,
  "テグメン": tegmenImage,
  "ユニバーサル・ユーザー・マニュアル": universalUsersManualImage,
  "エンバー・ルーメン": emberImage,
  "ウェイド・リップル": wadeImage,
  "ゲイル・キュミュラス": galeImage,
  "ファーン": fernImage,
  "シンダー・ルーメン": cinderImage,
  "バーニー・ルーメン": bernieImage,
  "クロッド": clodImage,
  "アラン": alanElementImage,
  "ハロルド": haroldImage,
  "ブルック": brookImage,
  "レイク": lakeImage,
  "メリダ": meridaImage,
  "アンガス": angusBraveImage,
  "ファーガス（王）": fergusImage,
  "エリノア（王妃）": elinorImage,
  "おばあさん": grandmotherBraveImage,
  "ディンウォール卿": dinwallBraveImage,
  "マクガフィン卿": macguffinBraveImage,
  "マッキントッシュ卿": mcintoshBraveImage,
  "ハリス/ヒューバート/ヘイミッシュ": braveTripletsImage,
  "ジェームズ・P・サリバン（サリー）": sulleyMonstersImage,
  "マイク・ワゾウスキ": mikeMonstersImage,
  "ブー": booMonstersImage,
  "ランドール": randallMonstersImage,
  "ランドール・ボッグス": randallMonstersImage,
  "セリア": celiaMonstersImage,
  "ロズ": rozMonstersImage,
  "イエティ": yetiMonstersImage,
  "ウォーターヌース": waternooseMonstersImage,
  "スミティ": smittyMonstersImage,
  "ニードルマン": needlemanMonstersImage,
  "ファンガス": fungusMonstersImage,
  "スクイシー": squishyMonstersUniversityImage,
  "ドン": donMonstersUniversityImage,
  "テリ＆テリー・ペリー": terriTerryMonstersUniversityImage,
  "アート": artMonstersUniversityImage,
  "シェリー・スクイブルズ": squibblesMonstersUniversityImage,
  "ハードスクラブル学長": hardscrabbleMonstersUniversityImage,
  "グレーブズ先生": gravesMonstersUniversityImage,
  "ジョニー・ワーシントン": johnnyMonstersUniversityImage,
  "ミゲル": cocoMiguelImage,
  "ミゲル・リヴェラ": cocoMiguelImage,
  "ヘクター": cocoHectorImage,
  "エルネスト・デラクルス": cocoErnestoImage,
  "イメルダ（ひいひいおばあちゃん）": cocoImeldaImage,
  "ママ・イメルダ": cocoImeldaImage,
  "ダンテ": cocoDanteImage,
  "ココ（ひいひいおばあちゃん）": cocoMamaImage,
  "ココ（ひいおばあちゃん）": cocoMamaImage,
  "ママ・ココ": cocoMamaImage,
  "オスカル／フェリペ": oscarFelipeImage,
  "お父さん": fatherCocoImage,
  "パパ・フリオ": papaJulioImage,
  "フリーダ・カーロ": fridaCocoImage,
  "ペピータ": pepitaCocoImage,
  "広場のマリアッチ": plazaMariachiCocoImage,
  "グスタヴォ": gustavoCocoImage,
  "事務官": clerkCocoImage,
  "レミー": remyRatatouilleImage,
  "リングイニ": linguiniRatatouilleImage,
  "アルフレッド・リングイニ": linguiniRatatouilleImage,
  "コレット": coletteRatatouilleImage,
  "エミール": emileRatatouilleImage,
  "スキナー": skinnerRatatouilleImage,
  "オーグスト・グストー": gusteauRatatouilleImage,
  "アントン・イーゴ": egoRatatouilleImage,
  "ジャンゴ": djangoRatatouilleImage,
  "メイベル": mabelBeaverImage,
  "キング・ジョージ": kingGeorgeBeaverImage,
  "ローフ": loafBeaverImage,
  "ジェリー市長": jerryBeaverImage,
  "エレン": ellenBeaverImage,
  "虫の女王": insectQueenBeaverImage,
  "ダイアン": dianeBeaverImage,
  "鳥の王": birdKingBeaverImage,
  "魚の女王": fishQueenBeaverImage,
  "爬虫類の女王たち": reptileQueensBeaverImage,
  "両生類の王": amphibianKingBeaverImage,
  "虫の王子": insectPrinceBeaverImage,
  "メイリン・リー": meilinTurningRedImage,
  "メイ（メイリン）": meilinTurningRedImage,
  "ミン": mingTurningRedImage,
  "ミリアム": miriamTurningRedImage,
  "プリヤ": priyaTurningRedImage,
  "アビー": abbyTurningRedImage,
  "ジン": jinTurningRedImage,
  "４★TOWN": fourTownTurningRedImage,
  "4*Town": fourTownTurningRedImage,
  "タイラー": tylerTurningRedImage,
  "デヴォン": devonTurningRedImage,
  "メイのおばあちゃん": meiGrandmotherTurningRedImage,
  "マンティコア": manticoreOnwardImage,
  "ブレイジー": blazeyOnwardImage,
  "ウィルデン・ライトフット": wildenOnwardImage,
  "ローレル・ライトフット": laurelOnwardImage,
  "バーリー・ライトフット": barleyOnwardImage,
  "イアン・ライトフット": ianOnwardImage,
  "アヴェル": averOnwardImage,
  "ガクストン": guxtonOnwardImage,
  "グレックリン": grecklinOnwardImage,
  "ゴア": goreOnwardImage,
  "コルト・ブロンコ": coltOnwardImage,
  "スペクター": specterOnwardImage,
  "デュードロップ": dewdropOnwardImage,
  "フェンウィック": fenwickOnwardImage,
  "エレナ（おばあちゃん）": cocoAbuelitaImage,
  "ジョー・ガードナー": soulJoeImage,
  "22番": soul22Image,
  "ジェリー（カウンセラー）": soulCounselorsImage,
  "ドロシア・ウィリアムス": soulDorotheaImage,
  "リバ・ガードナー": soulLibbaImage,
  "カーリー": soulCurlyImage,
  "コニー": soulConnieImage,
  "ストリートミュージシャン": soulStreetMusicianImage,
  "デズ": soulDezImage,
  "テリー": soulTerryImage,
  "ポール": soulPaulImage,
  "ムーンウィンド": soulMoonwindImage,
  "メルバ": soulMelbaImage,
  "医師": soulDoctorImage,
  "フィン・マックミサイル": finnImage,
  "ホリー・シフトウェル": holleyImage,
  "フランチェスコ・ベルヌーイ": francescoImage,
  "ザンダップ教授": professorZImage,
  "ドック・ハドソン": docHudsonImage,
  "フィルモア": fillmoreImage,
  "ラモーン": ramoneImage,
  "ウォーリー": wallEImage,
  "イヴ": eveImage,
  "モー": moImage,
  "艦長": captainImage,
  "オートパイロット（オート）": autoImage,
  "ジョン": johnImage,
  "メアリー": maryImage,
  "BNL会長": bnlChairmanImage,
  "イカリ": angerImage,
  "シンパイ": anxietyImage,
  "ハズカシ": embarrassmentImage,
  "ダリィ": ennuiImage,
  "イイナー": envyImage,
  "ヴァル・オルティス": valImage,
  "グレイス": graceImage,
  "Mr.インクレディブル": bobImage,
  "ボブ＜Mr.インクレディブル＞": bobImage,
  "イラスティガール": helenImage,
  "ヘレン＜イラスティガール＞": helenImage,
  "ヴァイオレット": violetImage,
  "ダッシュ": dashImage,
  "ジャック・ジャック": jackJackImage,
  "フロゾン": frozoneImage,
  "スクリーンスレイヴァー": screenslaverImage,
  "シンドローム": syndromeImage,
  "ハフ": huffImage,
  "ミラージュ": mirageImage,
  "エドナ・モード": ednaImage,
  "アンダーマイナー": underminerImage,
  "マッシモ": massimoImage,
  "ルカ": lucaImage,
  "マキャベリ": machiavelliImage,
  "アルベルト": albertoImage,
  "ジュリア": giuliaImage,
  "アーロ": arloImage,
  "スポット": spotImage,
  "ナッシュ": nashImage,
  "バック": buckImage,
  "パパ": papaImage,
  "ブッチ": butchImage,
  "ママ": mamaImage,
  "ラムジー": ramseyImage,
  "リビー": libbyImage,
};

const initialCharacters = [
  { id: 1, name: "エルサ", film: "アナと雪の女王", voice: "松たか子", kind: "人間", traits: "責任感が強い・魔法", scene: "レット・イット・ゴーを歌う場面", color: "ice", emoji: "❄️", description: "氷の魔法を持つアレンデール王国の女王。" },
  { id: 2, name: "アナ", film: "アナと雪の女王", voice: "神田沙也加", kind: "人間", traits: "勇敢・前向き", scene: "姉を探して雪山へ向かう場面", color: "rose", emoji: "🌷", description: "姉エルサを大切に思う、明るく行動的な王女。" },
  { id: 3, name: "ラプンツェル", film: "塔の上のラプンツェル", voice: "中川翔子", kind: "人間", traits: "好奇心旺盛・絵が好き", scene: "ランタンが空に浮かぶ場面", color: "lavender", emoji: "🌼", description: "長い髪に不思議な力を秘めたプリンセス。" },
  { id: 4, name: "ミッキーマウス", film: "ファンタジア", voice: "星野貴紀", kind: "ミッキーマウス", traits: "陽気・いたずら好き", scene: "魔法使いの弟子の場面", color: "gold", emoji: "✨", description: "世界中で愛される、冒険好きなマウス。" },
  { id: 5, name: "シンバ", film: "ライオン・キング", voice: "賀来賢人", kind: "ライオン", traits: "勇敢・仲間思い", scene: "プライド・ロックへ帰る場面", color: "sunset", emoji: "🦁", description: "仲間とともに成長し、王国を取り戻すライオン。" },
  { id: 6, name: "アリエル", film: "リトル・マーメイド", voice: "豊原江理佳", kind: "人魚", traits: "好奇心旺盛・歌好き", scene: "海の上の世界に憧れる場面", color: "ocean", emoji: "🧜‍♀️", description: "人間の世界に憧れる、海の王女。" },
];
const initialGoods = [
  { id: 1, name: "エルサ ぬいぐるみ", character: "エルサ", category: "ぬいぐるみ", price: "¥3,200", store: "ディズニーストア", status: "販売中", emoji: "🧸" },
  { id: 2, name: "アナと雪の女王 アートブック", character: "エルサ", category: "書籍", price: "¥2,750", store: "オンラインショップ", status: "販売中", emoji: "📚" },
  { id: 3, name: "ラプンツェル キーホルダー", character: "ラプンツェル", category: "雑貨", price: "¥1,400", store: "ディズニーストア", status: "残りわずか", emoji: "🔑" },
  { id: 4, name: "ミッキー クラシックフィギュア", character: "ミッキーマウス", category: "フィギュア", price: "¥4,800", store: "ディズニーストア", status: "販売中", emoji: "🎁" },
  { id: 5, name: "シンバ ぬいぐるみ", character: "シンバ", category: "ぬいぐるみ", price: "¥2,900", store: "パークショップ", status: "販売終了", emoji: "🧸" },
  { id: 6, name: "アリエル マグカップ", character: "アリエル", category: "食器", price: "¥1,900", store: "オンラインショップ", status: "販売中", emoji: "☕" },
];
const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const apiUrl = path => API_BASE_URL + path;

function App() {
  const [auth, setAuth] = useState(() => read("storybook.auth", null));
  const [authMode, setAuthMode] = useState("login");
  const [adminCode, setAdminCode] = useState("");
  const [adminSession, setAdminSession] = useState(() => read("storybook.adminAuth", null));
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminUsersError, setAdminUsersError] = useState("");
  const [persistenceError, setPersistenceError] = useState("");
  const persistenceQueue = useRef(Promise.resolve());
  const [authForm, setAuthForm] = useState({ username: "", email: "", password: "", avatarData: null });
  const [avatarPreview, setAvatarPreview] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [settingsForm, setSettingsForm] = useState({ username: "", password: "", avatarData: undefined });
  const [settingsError, setSettingsError] = useState("");
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [recoveryFlow, setRecoveryFlow] = useState("");
  const [recoveryIdentifier, setRecoveryIdentifier] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [recoveryCurrentPassword, setRecoveryCurrentPassword] = useState("");
  const [recoveryPassword, setRecoveryPassword] = useState("");
  const [recoveryPasswordConfirmation, setRecoveryPasswordConfirmation] = useState("");
  const [recoveryMessage, setRecoveryMessage] = useState("");
  const [recoveryError, setRecoveryError] = useState("");
  const [recoveredUsername, setRecoveredUsername] = useState("");
  const passwordRules = [
    { label: "大文字の英字を1文字以上", valid: /[A-Z]/.test(authForm.password) },
    { label: "小文字の英字を1文字以上", valid: /[a-z]/.test(authForm.password) },
    { label: "数字を1文字以上", valid: /[0-9]/.test(authForm.password) },
    { label: "記号を1文字以上", valid: /[^A-Za-z0-9]/.test(authForm.password) },
    { label: "8文字以上", valid: authForm.password.length >= 8 },
  ];
  const passwordIsValid = passwordRules.every(rule => rule.valid);
  const changeAuthMode = mode => {
    setAuthMode(mode);
    setAdminCode("");
    setAuthForm({ username: "", email: "", password: "", avatarData: null });
    setAvatarPreview("");
    setAuthError("");
  };
  const [characters, setCharacters] = useState([]);
  const [charactersLoading, setCharactersLoading] = useState(true);
  const [charactersError, setCharactersError] = useState("");
  const [goods, setGoods] = useState(() => read("storybook.goods", initialGoods));
  const [favorites, setFavorites] = useState([]);
  const [collections, setCollections] = useState([]);
  const [userGoods, setUserGoods] = useState({});
  const [reviews, setReviews] = useState([]);
  const [active, setActive] = useState("characters");
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("すべて");
  const [sortDirection, setSortDirection] = useState("asc");
  const [admin] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [toast, setToast] = useState("");
  const [memo, setMemo] = useState({});
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [tagText, setTagText] = useState("");
  const [userTags, setUserTags] = useState({});
  const [quizScore, setQuizScore] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState("");
  const [quizQuestion, setQuizQuestion] = useState(0);
  const [sceneVotes, setSceneVotes] = useState({});

  const accountDataKey = key => `storybook.account.${auth?.user?.id}.${key}`;
  const persist = (key, setter) => value => {
    if (auth?.readOnly) return;
    setter(value);
    if (auth?.user?.id) {
      localStorage.setItem(accountDataKey(key), JSON.stringify(value));
      persistenceQueue.current = persistenceQueue.current.catch(() => {}).then(async () => {
        await requestJson("/api/me/data", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value }) });
        setPersistenceError("");
      }).catch(error => setPersistenceError(error.message || "ユーザー情報をDBに保存できませんでした。"));
    }
  };
  const saveGoods = persist("goods", setGoods);
  const saveCollections = persist("collections", setCollections);
  const saveUserGoods = persist("userGoods", setUserGoods);
  const saveReviews = persist("reviews", setReviews);
  const saveMemo = persist("memo", setMemo);
  const saveTags = persist("tags", setUserTags);
  const saveSceneVotes = persist("sceneVotes", setSceneVotes);
  const normalizeCharacter = (row, index = 0) => {
    const sample = initialCharacters.find(item => item.name === row.name);
    const isToyStoryFiveBlaze = row.name === "ブレイズ" && row.works?.some(work => work === "トイ・ストーリー５" || work === "Toy Story 5");
    const isLightyearMo = row.name === "モー" && row.works?.includes("バズ・ライトイヤー");
    const isUpTom = row.name === "トム" && row.works?.includes("カールじいさんの空飛ぶ家");
    const isBeaverTom = row.name === "トム" && row.works?.includes("私がビーバーになる時");
    return {
      id: row.character_id,
      displayNumber: index + 1,
      name: row.name,
      image: isLightyearMo
        ? lightyearMoImage
        : isToyStoryFiveBlaze
          ? toyFiveBlazeImage
        : isUpTom
          ? tomImage
        : isBeaverTom
          ? tomBeaverImage
        : row.name === "グイド" && row.works?.includes("カーズ")
        ? carsGuidoImage
        : characterImages[row.name] || sample?.image || null,
      description: row.description || "",
      traits: row.personality || "",
      personality: row.personality || "",
      works: row.works?.length ? row.works : (sample?.film ? [sample.film] : []),
      film: row.name === "グレイス"
        ? "インサイド・ヘッド２"
        : row.name === "グイド" && row.works?.includes("あの夏のルカ")
          ? "あの夏のルカ"
        : row.name === "ジル" || row.name === "ビル"
          ? "インサイド・ヘッド/インサイド・ヘッド2"
        : row.works?.includes("Mr.インクレディブル")
        ? "Mr.インクレディブル"
        : row.works?.length ? row.works.join("/") : (sample?.film || "作品未登録"),
      voice: row.voices?.length ? row.voices.join("・") : (sample?.voice || "未登録"),
      scene: sample?.scene || "登場シーン未登録",
      emoji: sample?.emoji || "✨",
      color: sample?.color || "ice",
    };
  };
  const requestJson = async (url, options, token = auth?.token) => {
    const headers = { ...(options?.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(apiUrl(url), { ...options, headers });
    if (response.status === 204) return null;
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || `APIエラー (${response.status})`);
    return body;
  };
  const loadCharacters = async (token = auth?.token) => {
    setCharactersLoading(true);
    setCharactersError("");
    try {
      const rows = await requestJson("/api/characters", undefined, token);
      setCharacters(rows.map(normalizeCharacter));
    } catch (error) {
      setCharactersError(error.message || "キャラクターを読み込めませんでした。");
    } finally {
      setCharactersLoading(false);
    }
  };
  const loadFavorites = async () => {
    if (!auth?.token || auth.admin) return;
    try {
      setFavorites(await requestJson("/api/me/favorites"));
    } catch (error) {
      setCharactersError(error.message || "お気に入りを読み込めませんでした。");
    }
  };
  useEffect(() => {
    const timer = window.setTimeout(() => { void loadCharacters(); }, 0);
    return () => window.clearTimeout(timer);
    // Fetch the initial DB state once; later reloads happen after login or a CRUD action.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!auth?.user?.id || auth.admin) return;
    let cancelled = false;
    const defaults = { collections: [], userGoods: {}, reviews: [], memo: {}, tags: {}, sceneVotes: {} };
    const localValues = Object.fromEntries(Object.keys(defaults).map(key => [key, read(accountDataKey(key), defaults[key])]));
    setFavorites([]);
    setCollections(localValues.collections);
    setUserGoods(localValues.userGoods);
    setReviews(localValues.reviews);
    setMemo(localValues.memo);
    setUserTags(localValues.tags);
    setSceneVotes(localValues.sceneVotes);
    setPersistenceError("");
    void loadFavorites();
    (async () => {
      try {
        const remote = await requestJson("/api/me/data");
        if (cancelled) return;
        const data = { ...defaults, ...remote };
        for (const key of Object.keys(defaults)) {
          if (!Object.prototype.hasOwnProperty.call(remote, key) && localStorage.getItem(accountDataKey(key)) !== null) {
            data[key] = localValues[key];
            await requestJson("/api/me/data", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value: data[key] }) });
          }
          localStorage.setItem(accountDataKey(key), JSON.stringify(data[key]));
        }
        setCollections(data.collections);
        setUserGoods(data.userGoods);
        setReviews(data.reviews);
        setMemo(data.memo);
        setUserTags(data.tags);
        setSceneVotes(data.sceneVotes);
      } catch (error) {
        if (!cancelled) setPersistenceError(error.message || "ユーザー情報をDBから読み込めませんでした。");
      }
    })();
    return () => { cancelled = true; };
    // Load user-specific records from PostgreSQL when the account changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth?.user?.id]);
  useEffect(() => {
    if (!auth?.admin) return;
    let cancelled = false;
    requestJson("/api/admin/users", undefined, auth.token).then(rows => {
      if (!cancelled) { setAdminUsers(rows); setAdminUsersError(""); }
    }).catch(error => { if (!cancelled) setAdminUsersError(error.message || "ユーザー一覧を読み込めませんでした。"); });
    return () => { cancelled = true; };
  }, [auth?.admin, auth?.token]);
  const notify = message => { setToast(message); window.setTimeout(() => setToast(""), 2200); };
  const filteredCharacters = useMemo(() => characters
    .filter(item => `${item.name} ${item.works?.join(" ") || item.film} ${item.voice} ${item.traits} ${item.scene}`.toLowerCase().includes(query.toLowerCase()))
    .sort((first, second) => {
      const comparison = first.name.localeCompare(second.name, "ja");
      return sortDirection === "asc" ? comparison : -comparison;
    }), [characters, query, sortDirection]);
  const current = characters.find(item => item.id === selected);
  const relatedGoods = character => goods.filter(item => item.character === character?.name);
  const addToCollection = id => {
    if (auth?.readOnly) return;
    if (!collections.length) { const created = [{ id: Date.now(), name: "お気に入りコレクション", ids: [id], emoji: "✨" }]; saveCollections(created); notify("コレクションを作りました"); return; }
    const target = collections[0]; saveCollections(collections.map(item => item.id === target.id ? { ...item, ids: item.ids.includes(id) ? item.ids : [...item.ids, id] } : item)); notify(`「${target.name}」に追加しました`);
  };
  const toggleFavorite = async id => {
    if (auth?.readOnly) return;
    try {
      await requestJson(favorites.includes(id) ? `/api/me/favorites/${id}` : "/api/me/favorites", {
        method: favorites.includes(id) ? "DELETE" : "POST",
        ...(favorites.includes(id) ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify({ characterId: id }) }),
      });
      await loadFavorites();
      notify(favorites.includes(id) ? "お気に入りから外しました" : "お気に入りに登録しました");
    } catch (error) {
      setCharactersError(error.message || "お気に入りを更新できませんでした。");
    }
  };
  const setGoodsStatus = (id, status) => { const next = { ...userGoods, [id]: userGoods[id] === status ? null : status }; saveUserGoods(next); notify(status === "want" ? "欲しいものリストを更新しました" : "コレクションを更新しました"); };
  const openForm = (type, item = null) => { setEditing({ type, id: item?.id }); setForm(item ? { ...item } : type === "character" ? { name: "", film: "", voice: "", traits: "", scene: "", description: "", emoji: "✨", color: "ice" } : { name: "", character: characters[0]?.name || "", category: "雑貨", price: "¥0", store: "ディズニーストア", status: "販売中", emoji: "🎁" }); };
  const submitForm = async event => {
    event.preventDefault();
    if (editing.type === "character") {
      try {
        const body = { name: form.name, description: form.description || null, personality: form.personality ?? form.traits ?? null };
        await requestJson(editing.id ? `/api/characters/${editing.id}` : "/api/characters", {
          method: editing.id ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        await loadCharacters();
        setEditing(null);
        notify("キャラクター情報をDBに保存しました");
      } catch (error) {
        setCharactersError(error.message || "保存に失敗しました。");
      }
      return;
    }
    saveGoods(editing.id ? goods.map(item => item.id === editing.id ? { ...form, id: item.id } : item) : [...goods, { ...form, id: Date.now() }]);
    setEditing(null); notify("グッズ情報を保存しました");
  };
  const removeItem = async (type, id) => {
    if (type === "character") {
      try {
        await requestJson(`/api/characters/${id}`, { method: "DELETE" });
        await loadCharacters();
        if (selected === id) setSelected(null);
        notify("キャラクターをDBから削除しました");
      } catch (error) {
        setCharactersError(error.message || "削除に失敗しました。");
      }
      return;
    }
    saveGoods(goods.filter(item => item.id !== id));
    const next = { ...userGoods };
    delete next[id];
    saveUserGoods(next);
    notify("グッズ情報を削除しました");
  };
  const addReview = event => { event.preventDefault(); if (!reviewText.trim()) return; saveReviews([{ id: Date.now(), target: selected, author: "あなた", text: reviewText.trim(), rating: reviewRating, date: new Date().toLocaleDateString("ja-JP") }, ...reviews]); setReviewText(""); notify("レビューを投稿しました"); };
  const addTag = event => { event.preventDefault(); if (!tagText.trim() || !selected) return; saveTags({ ...userTags, [selected]: [...new Set([...(userTags[selected] || []), tagText.trim()])] }); setTagText(""); };
  const answerQuiz = answer => { if (quizScore !== null) return; setQuizAnswer(answer); setQuizScore(answer === characters[quizQuestion % characters.length]?.name ? 1 : 0); };
  const nextQuiz = () => { setQuizQuestion(quizQuestion + 1); setQuizScore(null); setQuizAnswer(""); };
  const openAccountSettings = () => {
    setSettingsForm({ username: auth.user?.name || "", email: auth.user?.email || "", currentPassword: "", password: "", passwordConfirmation: "", avatarData: auth.user?.avatar ?? null });
    setSettingsError("");
    setSettingsSaved(false);
    setAccountMenuOpen(false);
    setActive("settings");
    setSelected(null);
  };
  const saveAccountSettings = async event => {
    event.preventDefault();
    setSettingsError("");
    setSettingsSaved(false);
    try {
      const result = await requestJson("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: settingsForm.username,
          email: settingsForm.email,
          ...(settingsForm.password ? { currentPassword: settingsForm.currentPassword, password: settingsForm.password, passwordConfirmation: settingsForm.passwordConfirmation } : {}),
          ...(settingsForm.avatarData !== undefined ? { avatarData: settingsForm.avatarData } : {}),
        }),
      });
      const nextAuth = { ...auth, user: result.user };
      localStorage.setItem("storybook.auth", JSON.stringify(nextAuth));
      setAuth(nextAuth);
      setSettingsForm(current => ({ ...current, currentPassword: "", password: "", passwordConfirmation: "" }));
      setSettingsSaved(true);
    } catch (error) {
      setSettingsError(error.message || "設定を保存できませんでした。");
    }
  };
  const requestRecovery = async event => {
    event.preventDefault();
    setRecoveryError("");
    setRecoveryMessage("");
    try {
      const endpoint = recoveryFlow === "username" ? "/api/auth/recovery/username" : "/api/auth/recovery/password";
      const body = recoveryFlow === "username"
        ? { email: recoveryEmail, password: recoveryCurrentPassword }
        : { username: recoveryIdentifier, email: recoveryEmail, newPassword: recoveryPassword, passwordConfirmation: recoveryPasswordConfirmation };
      const result = await requestJson(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (recoveryFlow === "username") setRecoveredUsername(result.username);
      else setRecoveryMessage(result.message);
    } catch (error) {
      setRecoveryError(error.message || "メールを送信できませんでした。");
    }
  };
  const logout = () => {
    setAccountMenuOpen(false);
    if (window.confirm("ログアウトしますか？")) {
      localStorage.removeItem("storybook.auth");
      setAuth(null);
      setAuthMode("login");
      setAuthForm({ username: "", email: "", password: "", avatarData: null });
      setAvatarPreview("");
      setAuthError("");
      setActive("characters");
      setSelected(null);
    }
  };
  const deleteAccount = async () => {
    setAccountMenuOpen(false);
    if (!window.confirm("アカウントを削除しますか？\n削除するとログインできなくなり、この操作は取り消せません。")) return;
    const password = window.prompt("本人確認のため、現在のパスワードを入力してください。");
    if (password === null) return;
    try {
      await requestJson("/api/auth/me", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      for (const key of Object.keys(localStorage)) {
        if (key.startsWith("storybook.")) localStorage.removeItem(key);
      }
      setAuth(null);
      setAuthMode("login");
      setAuthForm({ username: "", email: "", password: "", avatarData: null });
      setAvatarPreview("");
      setAuthError("");
      setActive("characters");
      setSelected(null);
    } catch (error) {
      window.alert(error.message || "アカウントを削除できませんでした。");
    }
  };
  const submitAuth = async event => {
    event.preventDefault();
    if (authSubmitting) return;
    setAuthError("");
    setAuthSubmitting(true);
    try {
      if (authMode === "admin") {
        const response = await fetch(apiUrl("/api/auth/admin-login"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: adminCode }) });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "管理者コードが正しくありません。");
        const session = { token: result.token, user: { id: "admin", name: "管理者" }, admin: true };
        localStorage.setItem("storybook.auth", JSON.stringify(session));
        localStorage.setItem("storybook.adminAuth", JSON.stringify(session));
        setAdminSession(session);
        setAdminUsers([]);
        setAuth(session);
        setActive("admin-users");
        setSelected(null);
        return;
      }
      const fields = new FormData(event.currentTarget);
      const submittedValues = {
        username: String(fields.get(authMode === "login" ? "login_username" : "register_username") || "").trim(),
        password: String(fields.get(authMode === "login" ? "login_password" : "register_password") || ""),
        ...(authMode === "register" ? { email: String(fields.get("email") || "").trim(), avatarData: authForm.avatarData } : {}),
      };
      const response = await fetch(apiUrl(`/api/auth/${authMode === "register" ? "register" : "login"}`), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submittedValues),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "認証に失敗しました。");
      const session = { token: result.token, user: result.user };
      localStorage.setItem("storybook.auth", JSON.stringify(session));
      setAuth(session);
      setCharactersLoading(true);
      setCharactersError("");
      try {
        const rows = await requestJson("/api/characters", undefined, session.token);
        setCharacters(rows.map(normalizeCharacter));
      } catch (error) {
        setCharactersError(error.message || "キャラクターを読み込めませんでした。");
      } finally {
        setCharactersLoading(false);
      }
    } catch (error) {
      setAuthError(error.message || "サーバーに接続できませんでした。");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const viewAdminUser = async userId => {
    try {
      const result = await requestJson(`/api/admin/users/${userId}/view`, { method: "POST" }, adminSession?.token || auth?.token);
      const session = { token: result.token, user: result.user, readOnly: true, adminView: true };
      localStorage.setItem("storybook.auth", JSON.stringify(session));
      setAuth(session);
      setActive("characters");
      setSelected(null);
      setQuery("");
    } catch (error) { setAdminUsersError(error.message || "ユーザー画面を開けませんでした。"); }
  };
  const deleteAdminUser = async user => {
    if (!window.confirm(`「${user.username}」を削除しますか？\n削除後はログインできなくなり、ユーザー情報も消去されます。この操作は取り消せません。`)) return;
    try {
      await requestJson(`/api/admin/users/${user.id}`, { method: "DELETE" }, adminSession?.token || auth?.token);
      setAdminUsers(current => current.filter(item => item.id !== user.id));
      setAdminUsersError("");
    } catch (error) { setAdminUsersError(error.message || "ユーザーを削除できませんでした。"); }
  };
  const returnToAdmin = () => {
    if (!adminSession) return;
    localStorage.setItem("storybook.auth", JSON.stringify(adminSession));
    setAuth(adminSession);
    setActive("admin-users");
    setSelected(null);
  };
  const logoutAdmin = () => {
    localStorage.removeItem("storybook.auth");
    localStorage.removeItem("storybook.adminAuth");
    setAdminSession(null);
    setAdminUsers([]);
    setAuth(null);
    setAuthMode("login");
    setAdminCode("");
  };

  if (recoveryFlow) return <main className="auth-screen"><section className="auth-panel"><div className="auth-form-wrap"><h1 className="auth-title">ディズニーキャラクター図鑑</h1><h2 className="recovery-title">{recoveryFlow === "username" ? "ユーザー名をお忘れですか？" : "パスワードをお忘れですか？"}</h2><form className="auth-form" onSubmit={requestRecovery}>{recoveryFlow === "username" ? <><label>登録メールアドレス<input type="email" autoComplete="email" value={recoveryEmail} onChange={event => setRecoveryEmail(event.target.value)} required/></label><label>パスワード<input type="password" autoComplete="current-password" value={recoveryCurrentPassword} onChange={event => setRecoveryCurrentPassword(event.target.value)} required/></label>{recoveredUsername && <p className="recovered-username">ユーザー名：{recoveredUsername}</p>}</> : <><label>ユーザー名<input value={recoveryIdentifier} onChange={event => setRecoveryIdentifier(event.target.value)} required/></label><label>登録メールアドレス<input type="email" value={recoveryEmail} onChange={event => setRecoveryEmail(event.target.value)} required/></label><label>新しいパスワード<input type="password" minLength={8} value={recoveryPassword} onChange={event => setRecoveryPassword(event.target.value)} required/></label><label>新しいパスワード（確認用）<input type="password" minLength={8} value={recoveryPasswordConfirmation} onChange={event => setRecoveryPasswordConfirmation(event.target.value)} required/></label></>}{recoveryError && <div className="auth-error" role="alert">{recoveryError}</div>}{recoveryMessage && <div className="settings-success" role="status">{recoveryMessage}</div>}<button className="auth-submit">{recoveryFlow === "username" ? recoveredUsername ? "ユーザー名を確認しました" : "ユーザー名を確認" : "パスワードを再設定"}</button><button type="button" className="recovery-back" onClick={() => { setRecoveryFlow(""); setRecoveryMessage(""); setRecoveryError(""); setRecoveredUsername(""); }}>ログイン画面に戻る</button></form></div></section></main>;
  if (!auth) return <main className="auth-screen"><section className="auth-panel"><div className="auth-form-wrap"><h1 className="auth-title">ディズニーキャラクター図鑑</h1><div className="auth-tabs"><button type="button" className={authMode === "login" ? "active" : ""} onClick={() => changeAuthMode("login")}>ログイン</button><button type="button" className={authMode === "register" ? "active" : ""} onClick={() => changeAuthMode("register")}>新規登録</button><button type="button" className={authMode === "admin" ? "active" : ""} onClick={() => changeAuthMode("admin")}>管理者モード</button></div><form key={authMode} className="auth-form" autoComplete="off" onSubmit={submitAuth}>{authMode === "admin" ? <label>管理者コード<input type="password" name="admin_code" autoComplete="off" value={adminCode} onChange={event => setAdminCode(event.target.value)} placeholder="管理者コード" required/></label> : <><label>ユーザー名<input name={authMode === "login" ? "login_username" : "register_username"} autoComplete={authMode === "login" ? "off" : "username"} minLength={3} maxLength={50} value={authForm.username} onChange={event => setAuthForm({ ...authForm, username: event.target.value })} placeholder="ユーザー名" required/></label>{authMode === "register" && <label>メールアドレス<input type="email" name="email" autoComplete="email" value={authForm.email} onChange={event => setAuthForm({ ...authForm, email: event.target.value })} placeholder="メールアドレス" required/></label>}<label>パスワード<input type="password" name={authMode === "login" ? "login_password" : "register_password"} autoComplete={authMode === "login" ? "off" : "new-password"} data-lpignore={authMode === "login" ? "true" : undefined} data-1p-ignore={authMode === "login" ? "true" : undefined} data-bwignore={authMode === "login" ? "true" : undefined} minLength={authMode === "register" ? 8 : undefined} value={authForm.password} onChange={event => setAuthForm({ ...authForm, password: event.target.value })} placeholder="パスワード" required/></label>{authMode === "register" && <div className="password-rules" aria-live="polite">{passwordRules.map(rule => <div className={rule.valid ? "rule-valid" : ""} key={rule.label}><span>{rule.valid ? "✓" : "○"}</span>{rule.label}</div>)}</div>}{authMode === "register" && <div className="avatar-picker"><div className="avatar-preview">{avatarPreview ? <img src={avatarPreview} alt="選択したアカウント写真"/> : "＋"}</div><label className="avatar-select">アカウント写真を選択<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={event => { const file = event.target.files?.[0]; if (!file) return; if (file.size > 2 * 1024 * 1024) { setAuthError("写真は2MB以内の画像を選択してください。"); return; } const reader = new FileReader(); reader.onload = () => { const image = String(reader.result); setAvatarPreview(image); setAuthForm(current => ({ ...current, avatarData: image })); setAuthError(""); }; reader.readAsDataURL(file); }}/></label></div>}</>}{authError && <div className="auth-error" role="alert">{authError}</div>}<button className="auth-submit" disabled={authSubmitting || (authMode === "register" && !passwordIsValid)}>{authMode === "admin" ? "管理者ログイン" : authMode === "login" ? "ログイン" : "新規登録"}</button>{authMode === "login" && <div className="recovery-links"><button type="button" onClick={() => { setRecoveryFlow("username"); setRecoveryIdentifier(""); setRecoveryError(""); setRecoveryMessage(""); }}>ユーザー名をお忘れですか？</button><button type="button" onClick={() => { setRecoveryFlow("password"); setRecoveryIdentifier(""); setRecoveryError(""); setRecoveryMessage(""); }}>パスワードをお忘れですか？</button></div>}</form></div></section></main>;

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#home" onClick={event => { event.preventDefault(); setActive("characters"); setSelected(null); }}><span className="brand-mark">✦</span><span>ディズニーキャラクター図鑑<small>キャラクター図鑑</small></span></a>
      <div className="side-label">メニュー</div>
      <nav className="nav-list">
        {(auth.admin ? [{ id: "admin-users", icon: "▤", label: "登録ユーザー" }] : [{ id: "characters", icon: "✧", label: "キャラクター図鑑" }, { id: "favorites", icon: "♡", label: "お気に入り", count: favorites.length }, { id: "goods", icon: "◇", label: "グッズを探す" }, { id: "collection", icon: "▧", label: "マイコレクション" }, { id: "reviews", icon: "✎", label: "レビュー" }, { id: "quiz", icon: "✦", label: "キャラクタークイズ" }, { id: "scenes", icon: "◉", label: "シーン投票" }]).map(item => <button key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => { setActive(item.id); setSelected(null); setQuery(""); }}><span className="nav-icon">{item.icon}</span>{item.label}{item.count > 0 && <span className="nav-count">{item.count}</span>}</button>)}
      </nav>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="breadcrumbs"><span>ディズニーキャラクター図鑑</span><i>/</i><b>{auth.adminView ? `閲覧中：${auth.user?.name}` : auth.admin ? "登録ユーザー" : selected ? current?.name : ({ characters: "図鑑", favorites: "お気に入り", goods: "グッズ", collection: "マイコレクション", reviews: "レビュー", quiz: "クイズ", scenes: "シーン投票", admin: "管理コンソール", settings: "アカウント設定" }[active] || "図鑑")}</b></div><div className="top-actions account-actions">{auth.adminView ? <><span className="today">閲覧専用</span><button className="outline-button admin-return-button" onClick={returnToAdmin}>← 管理者に戻る</button></> : auth.admin ? <><span className="today">管理者モード</span><button className="outline-button" onClick={logoutAdmin}>ログアウト</button></> : <><span className="today">{auth.user?.name}</span><button className="top-avatar account-avatar-button" aria-label="アカウントメニュー" aria-expanded={accountMenuOpen} onClick={() => setAccountMenuOpen(!accountMenuOpen)}>{auth.user?.avatar ? <img src={auth.user.avatar} alt=""/> : auth.user?.name?.slice(0, 1)}</button>{accountMenuOpen && <div className="account-menu"><button onClick={openAccountSettings}>⚙ 設定</button><button onClick={logout}>↪ ログアウト</button><button className="account-delete" onClick={deleteAccount}>アカウントを削除</button></div>}</>}</div></header>
      <div className="page-wrap">
        {auth.admin && active === "admin-users" && <AdminUsersPage users={adminUsers} error={adminUsersError} onView={viewAdminUser} onDelete={deleteAdminUser} onReload={() => { setAdminUsersError(""); requestJson("/api/admin/users", undefined, auth.token).then(setAdminUsers).catch(error => setAdminUsersError(error.message)); }}/>}
        {persistenceError && <div className="empty-panel persistence-error" role="alert">{persistenceError}</div>}
        {charactersError && active !== "characters" && <div className="empty-panel" role="alert">{charactersError}<button className="text-link" onClick={loadCharacters}> 再読み込み</button></div>}
        {active === "settings" && <><PageTitle eyebrow="ACCOUNT" title="アカウント設定" subtitle="ユーザー情報を変更できます。"/><form className="settings-form" onSubmit={saveAccountSettings}><label>ユーザー名<input value={settingsForm.username} minLength={3} maxLength={50} onChange={event => setSettingsForm({ ...settingsForm, username: event.target.value })} required/></label><label>メールアドレス<input type="email" value={settingsForm.email} onChange={event => setSettingsForm({ ...settingsForm, email: event.target.value })} required/></label><label>現在のパスワード<input type="password" autoComplete="current-password" value={settingsForm.currentPassword} onChange={event => setSettingsForm({ ...settingsForm, currentPassword: event.target.value })} placeholder="パスワードを変更する場合に入力"/></label><label>新しいパスワード<input type="password" autoComplete="new-password" value={settingsForm.password} onChange={event => setSettingsForm({ ...settingsForm, password: event.target.value })} placeholder="パスワードを変更する場合に入力"/></label><label>新しいパスワード（確認用）<input type="password" autoComplete="new-password" value={settingsForm.passwordConfirmation} onChange={event => setSettingsForm({ ...settingsForm, passwordConfirmation: event.target.value })} placeholder="新しいパスワードをもう一度入力"/></label><div className="settings-avatar"><span>アカウント写真</span><div className="avatar-preview">{settingsForm.avatarData ? <img src={settingsForm.avatarData} alt="現在のアカウント写真"/> : "＋"}</div><label className="avatar-select">写真を選択<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={event => { const file = event.target.files?.[0]; if (!file) return; if (file.size > 2 * 1024 * 1024) { setSettingsError("写真は2MB以内の画像を選択してください。"); return; } const reader = new FileReader(); reader.onload = () => { setSettingsForm(current => ({ ...current, avatarData: String(reader.result) })); setSettingsError(""); }; reader.readAsDataURL(file); }}/></label><button type="button" className="remove-avatar" onClick={() => setSettingsForm({ ...settingsForm, avatarData: null })}>写真を削除</button></div>{settingsError && <div className="auth-error" role="alert">{settingsError}</div>}{settingsSaved && <div className="settings-success" role="status">設定を保存しました。</div>}<div className="settings-actions"><button type="button" className="outline-button" onClick={() => setActive("characters")}>戻る</button><button className="primary-button">変更を保存</button></div></form><div className="recovery-links settings-recovery"><button onClick={() => { setRecoveryFlow("username"); setRecoveryIdentifier(""); setRecoveryError(""); setRecoveryMessage(""); }}>ユーザー名をお忘れですか？</button><button onClick={() => { setRecoveryFlow("password"); setRecoveryIdentifier(""); setRecoveryError(""); setRecoveryMessage(""); }}>パスワードをお忘れですか？</button></div></>}
        {active === "characters" && !selected && <>
          <section className="hero"><div className="hero-copy"><div className="eyebrow"><span /> あなたのディズニー図鑑</div><h1>物語の世界へ、<br /><em>もう一度。</em></h1><p>大好きなキャラクターとの物語を、もっと近くに。<br />作品も、グッズも、あなたの「好き」もここに集めよう。</p><button className="hero-cta" onClick={() => document.getElementById("archive-list")?.scrollIntoView({ behavior: "smooth" })}>図鑑を見てみる <span>↘</span></button></div><div className="hero-art"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-moon">✦</div><div className="hero-spark spark-one">✧</div><div className="hero-spark spark-two">✦</div><div className="hero-character">❄</div><div className="hero-caption"><small>おすすめキャラクター</small><b>エルサ</b><span>アナと雪の女王 · 2013</span></div><div className="hero-note">「ありのままで」<small>あの名シーンを、もう一度。</small></div></div><div className="hero-bottom"><span>01 — お気に入りを見つけよう</span><span>SCROLL TO メニュー ↓</span></div></section>
          <section className="section-block" id="archive-list"><div className="section-heading"><div><div className="eyebrow muted">物語が広がる世界</div><h2>キャラクター図鑑<span>キャラクター図鑑</span></h2></div><span className="result-count">全 {characters.length} キャラクター</span></div><div className="search-row"><label className="search-box"><span>⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="名前・作品・声優・シーンから検索"/><kbd>⌘ K</kbd></label><select value={sortDirection} onChange={event => setSortDirection(event.target.value)} aria-label="キャラクターの並び順"><option value="asc">昇順</option><option value="desc">降順</option></select></div>{charactersError && <div className="empty-panel" role="alert">{charactersError}<button className="text-link" onClick={loadCharacters}> 再読み込み</button></div>}{charactersLoading ? <div className="empty-panel">データベースからキャラクターを読み込み中…</div> : <CharacterGrid items={filteredCharacters} favorites={favorites} onSelect={setSelected} onFavorite={toggleFavorite} readOnly={auth.readOnly}/>}</section>
          <div className="inspiration-banner"><div className="banner-star">✧</div><div><small>あなたの物語は続く</small><h3>好きなキャラクターから、<br />映画とグッズの世界へ。</h3></div><button onClick={() => setActive("favorites")}>お気に入りを見る <span>→</span></button><span className="banner-decoration">✧</span></div>
        </>}
        {active === "characters" && selected && current && <CharacterDetail item={current} favorites={favorites} onFavorite={toggleFavorite} goods={relatedGoods(current)} userGoods={userGoods} onGoodsStatus={setGoodsStatus} onCollection={addToCollection} onBack={() => setSelected(null)} memo={memo[selected] || ""} onMemo={value => saveMemo({ ...memo, [selected]: value })} tags={userTags[selected] || []} tagText={tagText} setTagText={setTagText} addTag={addTag} reviews={reviews.filter(item => item.target === selected)} reviewText={reviewText} setReviewText={setReviewText} reviewRating={reviewRating} setReviewRating={setReviewRating} addReview={addReview} readOnly={auth.readOnly} admin={admin} onEdit={() => openForm("character", current)} />}
        {active === "favorites" && <><PageTitle eyebrow="SAVED WITH LOVE" title="お気に入り" subtitle="心に残るキャラクターたち。"/><div className="favorite-note">♡ <span>あなたのお気に入り <b>{favorites.length}</b> キャラクター</span></div><CharacterGrid items={characters.filter(item => favorites.includes(item.id))} favorites={favorites} onSelect={id => { setSelected(id); setActive("characters"); }} onFavorite={toggleFavorite} readOnly={auth.readOnly}/><h3 className="subsection-title">お気に入りから見つける</h3><div className="related-summary"><div><span className="summary-icon">🎬</span><b>出演作品</b><small>お気に入りキャラクターの作品をチェック</small></div><div className="summary-tags">{[...new Set(characters.filter(item => favorites.includes(item.id)).flatMap(item => item.works?.length ? item.works : [item.film]))].map(film => <button key={film} onClick={() => { setActive("characters"); setQuery(film); }}>{film} →</button>)}</div></div><div className="related-summary"><div><span className="summary-icon">🎁</span><b>関連グッズ</b><small>お気に入りキャラクターのグッズを探す</small></div><div className="summary-tags">{goods.filter(item => favorites.some(id => characters.find(character => character.id === id)?.name === item.character)).slice(0, 4).map(item => <button key={item.id} onClick={() => setActive("goods")}>{item.name} →</button>)}{!goods.some(item => favorites.some(id => characters.find(character => character.id === id)?.name === item.character)) && <span>関連グッズはまだありません</span>}</div></div></>}
        {active === "goods" && <GoodsPage goods={goods} userGoods={userGoods} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} onStatus={setGoodsStatus} readOnly={auth.readOnly} admin={admin} onAdd={() => openForm("goods")} onEdit={item => openForm("goods", item)} onDelete={id => removeItem("goods", id)} favorites={favorites}/>}
        {active === "collection" && <><PageTitle eyebrow="YOUR 小さな宝物" title="マイコレクション" subtitle="好きなキャラクターと、集めたいグッズをひとまとめに。"/><div className="collection-layout">{collections.map(collection => <div className="collection-card" key={collection.id}><div className="collection-top"><span>{collection.emoji}</span><button aria-label="コレクションメニュー">···</button></div><h3>{collection.name}</h3><p>{collection.ids.length} キャラクター · あなたのコレクション</p><div className="collection-faces">{collection.ids.map(id => characters.find(item => item.id === id)).filter(Boolean).slice(0, 5).map(item => <button key={item.id} className={`face ${item.color}`} onClick={() => { setSelected(item.id); setActive("characters"); }}>{item.emoji}</button>)}<button className="face add-face" onClick={() => setActive("characters")}>＋</button></div><button className="text-link" onClick={() => setActive("favorites")}>コレクションを開く →</button></div>)}{!auth.readOnly && <button className="new-collection" onClick={() => { const name = window.prompt("コレクション名を入力してください"); if (name?.trim()) { saveCollections([...collections, { id: Date.now(), name: name.trim(), ids: [], emoji: "✦" }]); notify("コレクションを作りました"); } }}><span>＋</span><b>新しいコレクション</b><small>自分だけのテーマでまとめよう</small></button>}</div><h3 className="subsection-title">グッズのコレクション</h3><div className="goods-grid">{goods.filter(item => userGoods[item.id] === "owned").map(item => <GoodsCard key={item.id} item={item} status={userGoods[item.id]} onStatus={setGoodsStatus} />)}{!goods.some(item => userGoods[item.id] === "owned") && <div className="empty-panel">まだ所持グッズがありません。グッズ一覧からコレクションに追加できます。</div>}</div></>}
        {active === "reviews" && <><PageTitle eyebrow="SHARE YOUR THOUGHTS" title="みんなのレビュー" subtitle="作品やキャラクターへの想いを共有しよう。"/><div className="review-layout"><div className="review-intro"><span>✎</span><h3>物語の余韻を<br />言葉にしてみよう。</h3><p>お気に入りの作品やキャラクターについて、あなたの感想を聞かせてください。</p></div><div className="review-list">{reviews.length ? reviews.map(item => <div className="review-item" key={item.id}><div className="review-item-top"><div className="avatar">{item.author[0]}</div><div><b>{item.author}</b><small>{characters.find(character => character.id === item.target)?.name || "作品レビュー"} · {item.date}</small></div><span className="stars">{"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}</span></div><p>{item.text}</p></div>) : <div className="empty-panel">まだレビューはありません。キャラクター詳細から感想を投稿してみましょう。</div>}</div></div><div className="review-prompt">作品やグッズのレビューは、関連する詳細ページから投稿できます。<button onClick={() => setActive("characters")}>図鑑を見る →</button></div></>}
        {active === "quiz" && <><PageTitle eyebrow="A LITTLE STORY QUIZ" title="キャラクタークイズ" subtitle="作品の世界を思い出しながらチャレンジ。"/><div className="quiz-card"><div className="quiz-number">QUESTION {String(quizQuestion + 1).padStart(2, "0")} <span>· キャラクター編</span></div><div className="quiz-art">✦</div><h2>「{characters[quizQuestion % characters.length]?.scene}」<br />で知られるキャラクターは？</h2><div className="quiz-options">{[...characters.slice(quizQuestion % characters.length), ...characters.slice(0, quizQuestion % characters.length)].slice(0, 4).map(item => <button key={item.id} className={quizAnswer === item.name ? (item.id === characters[quizQuestion % characters.length]?.id ? "correct" : "incorrect") : ""} onClick={() => answerQuiz(item.name)}>{item.name}<span>→</span></button>)}</div>{quizScore !== null && <div className="quiz-result">{quizScore ? "正解です！✨" : `答えは「${characters[quizQuestion % characters.length]?.name}」でした。`}<button onClick={nextQuiz}>次の問題 →</button></div>}</div></>}
        {active === "scenes" && <><PageTitle eyebrow="ICONIC MOMENTS" title="名シーン投票" subtitle="あなたの心に残るシーンに一票を。"/><div className="scene-list">{characters.map(item => <div className="scene-vote-card" key={item.id}><span className={`scene-emoji ${item.color}`}>{item.emoji}</span><div><small>{item.film} · {item.name}</small><h3>{item.scene}</h3><p>{item.description}</p></div><div className="vote-side"><span>♡ {sceneVotes[item.id] || 0}</span><button disabled={auth.readOnly} className={sceneVotes[`${item.id}-voted`] ? "voted" : ""} onClick={() => { if (!sceneVotes[`${item.id}-voted`]) { const next = { ...sceneVotes, [item.id]: (sceneVotes[item.id] || 0) + 1, [`${item.id}-voted`]: true }; saveSceneVotes(next); notify("投票しました"); } else notify("投票済みです"); }}>投票する</button></div></div>)}</div></>}
        {active === "admin" && <AdminPage characters={characters} goods={goods} onAddCharacter={() => openForm("character")} onAddGoods={() => openForm("goods")} onEditCharacter={item => openForm("character", item)} onEditGoods={item => openForm("goods", item)} onDeleteCharacter={id => removeItem("character", id)} onDeleteGoods={id => removeItem("goods", id)} reviews={reviews} onDeleteReview={id => { saveReviews(reviews.filter(item => item.id !== id)); notify("レビューを削除しました"); }} />}
      </div>
      <footer className="footer"><a className="footer-brand" href="#top">✦ ディズニーキャラクター図鑑</a></footer>
    </main>
    {editing && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setEditing(null); }}><form className="edit-modal" onSubmit={submitForm}><div className="modal-head"><div><small>管理画面</small><h2>{editing.id ? "情報を編集" : "新しい情報を登録"}</h2></div><button type="button" className="close-button" onClick={() => setEditing(null)}>×</button></div>{editing.type === "character" ? <div className="form-grid"><Field label="キャラクター名" value={form.name} onChange={value => setForm({ ...form, name: value })} required/><Field label="性格・特徴" value={form.personality ?? form.traits} onChange={value => setForm({ ...form, personality: value, traits: value })}/><label className="form-field full">キャラクター紹介<textarea value={form.description || ""} onChange={event => setForm({ ...form, description: event.target.value })}/></label><p className="form-note">作品・声優・登場シーンは、対応するDBテーブルとAPIを追加した後に登録できます。</p></div> : <div className="form-grid"><Field label="商品名" value={form.name} onChange={value => setForm({ ...form, name: value })} required/><label className="form-field">関連キャラクター<select value={form.character} onChange={event => setForm({ ...form, character: event.target.value })}>{characters.map(item => <option key={item.id}>{item.name}</option>)}</select></label><Field label="カテゴリー" value={form.category} onChange={value => setForm({ ...form, category: value })}/><Field label="価格" value={form.price} onChange={value => setForm({ ...form, price: value })}/><Field label="販売店舗" value={form.store} onChange={value => setForm({ ...form, store: value })}/><label className="form-field">販売状況<select value={form.status} onChange={event => setForm({ ...form, status: event.target.value })}>{["販売中", "残りわずか", "販売終了"].map(item => <option key={item}>{item}</option>)}</select></label></div>}<div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setEditing(null)}>キャンセル</button><button className="primary-button">保存する <span>→</span></button></div></form></div>}
    {toast && <div className="toast">✦ {toast}</div>}
  </div>;
}

function AdminUsersPage({ users, error, onView, onDelete, onReload }) { return <><PageTitle eyebrow="管理者" title="登録ユーザー" subtitle="登録済みアカウントを確認し、必要に応じて削除できます。"/><div className="admin-table-wrap admin-users-table"><div className="admin-table-title"><div><b>ユーザー一覧</b><small>{users.length} 件のアカウント</small></div><button className="outline-button" onClick={onReload}>再読み込み</button></div>{error && <div className="auth-error" role="alert">{error}</div>}{users.length ? <table><thead><tr><th>ID</th><th>ユーザー名</th><th>メールアドレス</th><th>登録日時</th><th>操作</th></tr></thead><tbody>{users.map(user => <tr key={user.id}><td>{user.id}</td><td><button className="user-view-link" onClick={() => onView(user.id)}>{user.username}</button></td><td>{user.email || "未登録"}</td><td>{user.created_at ? new Date(user.created_at).toLocaleString("ja-JP") : "—"}</td><td><button className="danger" onClick={() => onDelete(user)}>削除</button></td></tr>)}</tbody></table> : !error ? <div className="empty-panel">登録ユーザーはいません。</div> : null}</div></>; }
function Field({ label, value, onChange, required }) { return <label className="form-field">{label}<input value={value || ""} onChange={event => onChange(event.target.value)} required={required}/></label>; }
function PageTitle({ eyebrow, title, subtitle }) { return <div className="page-title"><div className="eyebrow muted">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>; }
function CharacterGrid({ items, favorites, onSelect, onFavorite, readOnly = false }) { return items.length ? <div className="character-grid">{items.map(item => <article className="character-card" key={item.id}><button className="card-art-button" onClick={() => onSelect(item.id)} aria-label={`${item.name}の詳細`}><div className={`character-art ${item.color} ${item.image ? "has-portrait" : ""}`}><span className="art-index">{String(item.displayNumber).padStart(3, "0")}</span><span className="art-spark">✧</span>{item.image ? <img className="character-portrait" src={item.image} alt={item.name}/> : <span className="character-emoji">{item.emoji}</span>}</div></button><button className={`favorite-button ${favorites.includes(item.id) ? "is-favorite" : ""}`} aria-label={`${item.name}をお気に入り`} disabled={readOnly} onClick={() => onFavorite(item.id)}>{favorites.includes(item.id) ? "♥" : "♡"}</button><button className="character-info" onClick={() => onSelect(item.id)}><span className="character-category">{item.film}</span><b>{item.name}</b><span className="character-voice">VO. {item.voice}</span><span className="card-link">詳細を見る <i>↗</i></span></button></article>)}</div> : <div className="empty-panel">該当するキャラクターが見つかりません。検索条件を変えてみてください。</div>; }
function CharacterDetail({ item, favorites, onFavorite, goods, userGoods, onGoodsStatus, onCollection, onBack, memo, onMemo, tags, tagText, setTagText, addTag, reviews, reviewText, setReviewText, reviewRating, setReviewRating, addReview, readOnly = false, admin, onEdit }) { return <div className="detail-page"><button className="back-link" onClick={onBack}>← キャラクター図鑑に戻る</button><div className="detail-hero"><div className={`detail-art ${item.color} ${item.image ? "has-portrait" : ""}`}>{item.image ? <img className="character-portrait" src={item.image} alt={item.name}/> : <b>{item.emoji}</b>}<small>{String(item.displayNumber).padStart(3, "0")}</small></div><div className="detail-copy"><div className="eyebrow muted">CHARACTER PROFILE</div><h1>{item.name}</h1><p className="detail-film">{item.film}</p><p className="detail-description">{item.description || `${item.name}の物語と魅力を紹介します。`}</p><div className="detail-facts"><div><small>声優</small><b>{item.voice || "未登録"}</b></div><div><small>性格・特徴</small><b>{item.traits || "未登録"}</b></div><div><small>印象的な登場シーン</small><b>{item.scene || "未登録"}</b></div></div><div className="detail-actions">{!readOnly && <><button className={`primary-button ${favorites.includes(item.id) ? "saved" : ""}`} disabled={readOnly} onClick={() => onFavorite(item.id)}>{favorites.includes(item.id) ? "♥ お気に入り登録済み" : "♡ お気に入りに登録"}</button><button className="outline-button" onClick={() => onCollection(item.id)}>＋ マイ図鑑に追加</button>{admin && <button className="outline-button" onClick={onEdit}>✎ 編集</button>}</>}</div></div></div><section className="detail-section"><div className="section-heading"><div><div className="eyebrow muted">もう一度見たい作品</div><h2>出演作品 <span>出演作品</span></h2></div></div>{(item.works?.length ? item.works : [item.film]).map(work => <div className="work-card" key={work}><span className="work-icon">🎬</span><div><b>{work}</b><small>登場する作品</small></div><span className="work-year">ディズニー作品</span></div>)}</section><section className="detail-section"><div className="section-heading"><div><div className="eyebrow muted">小さな宝物</div><h2>関連グッズ <span>キャラクターグッズ</span></h2></div><span className="result-count">{goods.length} アイテム</span></div><div className="goods-grid">{goods.map(good => <GoodsCard key={good.id} item={good} status={userGoods[good.id]} onStatus={onGoodsStatus} readOnly={readOnly}/>)}{!goods.length && <div className="empty-panel">このキャラクターのグッズはまだ登録されていません。</div>}</div></section><section className="detail-section personal-section"><div className="section-heading"><div><div className="eyebrow muted">あなたの記録</div><h2>マイメモ・タグ <span>マイ図鑑</span></h2></div></div><label className="memo-label">このキャラクターへのメモ<textarea value={memo} readOnly={readOnly} onChange={event => onMemo(event.target.value)} placeholder="好きなところや思い出を書き留めておこう…"/></label><div className="tag-area"><b>あなたのタグ</b><div className="tag-list">{tags.map(tag => <span key={tag}>#{tag}</span>)}{!readOnly && <form onSubmit={addTag}><input value={tagText} onChange={event => setTagText(event.target.value)} placeholder="タグを追加"/><button>＋</button></form>}</div></div></section><section className="detail-section"><div className="section-heading"><div><div className="eyebrow muted">感想を共有</div><h2>レビュー <span>みんなのレビュー</span></h2></div></div>{!readOnly && <form className="review-form" onSubmit={addReview}><label>評価 <select value={reviewRating} onChange={event => setReviewRating(Number(event.target.value))}>{[5, 4, 3, 2, 1].map(value => <option key={value} value={value}>{"★".repeat(value)} ({value})</option>)}</select></label><textarea value={reviewText} onChange={event => setReviewText(event.target.value)} placeholder={`${item.name}についての感想を書いてみましょう…`}/><button className="primary-button">レビューを投稿 <span>→</span></button></form>}{reviews.map(review => <div className="review-item" key={review.id}><div className="review-item-top"><div className="avatar">あ</div><div><b>{review.author}</b><small>{review.date}</small></div><span className="stars">{"★".repeat(review.rating)}</span></div><p>{review.text}</p></div>)}</section></div>; }
function GoodsCard({ item, status, onStatus, readOnly = false }) { return <article className="goods-card"><div className="goods-art"><span>{item.emoji}</span><small>{item.category}</small><b className={`status-pill ${item.status === "販売終了" ? "ended" : ""}`}>{item.status}</b></div><div className="goods-card-body"><small>{item.character} · {item.store}</small><b>{item.name}</b><div className="goods-card-bottom"><strong>{item.price}</strong><span>{status === "owned" ? "✓ 所持" : status === "want" ? "♡ 欲しい" : ""}</span></div>{!readOnly && <div className="goods-actions"><button className={status === "want" ? "selected" : ""} onClick={() => onStatus(item.id, "want")}>♡ 欲しい</button><button className={status === "owned" ? "selected" : ""} onClick={() => onStatus(item.id, "owned")}>✓ 所持</button></div>}</div></article>; }
function GoodsPage({ goods, userGoods, query, setQuery, filter, setFilter, onStatus, admin, onAdd, onEdit, onDelete, favorites, readOnly = false }) { const categories = ["すべて", ...new Set(goods.map(item => item.category))]; const visible = goods.filter(item => `${item.name} ${item.character} ${item.category} ${item.store}`.toLowerCase().includes(query.toLowerCase()) && (filter === "すべて" || item.category === filter) && (favorites.length === 0 || true)); return <><PageTitle eyebrow="FIND YOUR 小さな宝物" title="グッズを探す" subtitle="お気に入りキャラクターの世界を、おうちにも。"/><div className="goods-toolbar"><label className="search-box"><span>⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="グッズ名・キャラクター名で検索"/></label><select value={filter} onChange={event => setFilter(event.target.value)} aria-label="グッズカテゴリー">{categories.map(item => <option key={item}>{item}</option>)}</select>{admin && <button className="primary-button" onClick={onAdd}>＋ グッズを登録</button>}</div><div className="goods-grid">{visible.map(item => <div className="goods-admin-wrap" key={item.id}><GoodsCard item={item} status={userGoods[item.id]} onStatus={onStatus} readOnly={readOnly}/>{admin && <div className="admin-card-actions"><button onClick={() => onEdit(item)}>編集</button><button onClick={() => onDelete(item.id)}>削除</button></div>}</div>)}</div>{!visible.length && <div className="empty-panel">グッズが見つかりません。</div>}<div className="store-note">販売状況・価格・店舗はサンプルデータです。<span>価格順で比較したいグッズをチェックできます。</span></div></>; }
function AdminPage({ characters, goods, onAddCharacter, onAddGoods, onEditCharacter, onEditGoods, onDeleteCharacter, onDeleteGoods, reviews, onDeleteReview }) { const [tab, setTab] = useState("characters"); return <><PageTitle eyebrow="情報管理" title="管理コンソール" subtitle="図鑑の情報を登録・編集して、物語のアーカイブを育てよう。"/><div className="admin-stats"><div><span>キャラクター</span><b>{characters.length}</b><small>キャラクター</small></div><div><span>作品</span><b>{new Set(characters.flatMap(item => item.works?.length ? item.works : [item.film])).size}</b><small>作品</small></div><div><span>グッズ</span><b>{goods.length}</b><small>グッズ</small></div><div><span>レビュー</span><b>{reviews.length}</b><small>レビュー</small></div></div><div className="admin-tabs"><button className={tab === "characters" ? "active" : ""} onClick={() => setTab("characters")}>キャラクター管理</button><button className={tab === "goods" ? "active" : ""} onClick={() => setTab("goods")}>グッズ管理</button><button className={tab === "reviews" ? "active" : ""} onClick={() => setTab("reviews")}>投稿管理</button></div>{tab === "characters" && <div className="admin-table-wrap"><div className="admin-table-title"><div><b>キャラクター一覧</b><small>キャラクター情報を管理します</small></div><button className="primary-button" onClick={onAddCharacter}>＋ 登録</button></div><table><thead><tr><th>キャラクター</th><th>作品</th><th>声優</th><th>操作</th></tr></thead><tbody>{characters.map(item => <tr key={item.id}><td><span className={`table-emoji ${item.color}`}>{item.emoji}</span><b>{item.name}</b></td><td>{item.film}</td><td>{item.voice}</td><td><button onClick={() => onEditCharacter(item)}>編集</button><button className="danger" onClick={() => onDeleteCharacter(item.id)}>削除</button></td></tr>)}</tbody></table></div>}{tab === "goods" && <div className="admin-table-wrap"><div className="admin-table-title"><div><b>グッズ一覧</b><small>商品と販売情報を管理します</small></div><button className="primary-button" onClick={onAddGoods}>＋ 登録</button></div><table><thead><tr><th>商品名</th><th>キャラクター</th><th>カテゴリー</th><th>価格</th><th>操作</th></tr></thead><tbody>{goods.map(item => <tr key={item.id}><td><span className="table-emoji gold">{item.emoji}</span><b>{item.name}</b></td><td>{item.character}</td><td>{item.category}</td><td>{item.price}</td><td><button onClick={() => onEditGoods(item)}>編集</button><button className="danger" onClick={() => onDeleteGoods(item.id)}>削除</button></td></tr>)}</tbody></table></div>}{tab === "reviews" && <div className="admin-table-wrap"><div className="admin-table-title"><div><b>レビュー・投稿</b><small>ユーザーの投稿を確認・管理します</small></div></div>{reviews.length ? <table><thead><tr><th>投稿者</th><th>対象</th><th>内容</th><th>操作</th></tr></thead><tbody>{reviews.map(item => <tr key={item.id}><td>{item.author}</td><td>{characters.find(character => character.id === item.target)?.name || "作品"}</td><td>{item.text}</td><td><button className="danger" onClick={() => onDeleteReview(item.id)}>削除</button></td></tr>)}</tbody></table> : <div className="empty-panel">まだ投稿はありません。</div>}</div>}</>; }

export default App;
