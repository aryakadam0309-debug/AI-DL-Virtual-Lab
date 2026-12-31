
import type { ComponentType } from "react";
import { Ma1Sim } from "./simulations/ma1";
import Ma2Sim from "./simulations/ma2/ma2sim";
import Ma3Sim from "./simulations/ma3/ma3sim";
import Ma4Sim from "./simulations/ma4/ma4sim";
import Ma5Sim from "./simulations/ma5/ma5sim";
import { Ma6Sim } from "./simulations/ma6";
import { St1Sim } from "./simulations/st1";
import St2Sim from "./simulations/st2";
import St3Sim from "./simulations/st3";
import St4Sim from "./simulations/st4";
import { St5Sim } from "./simulations/st5";
import St6Sim from "./simulations/st6";
import St7Sim from "./simulations/st7/st7sim";
import St8Sim from "./simulations/st8/st8sim";
import { St9Sim } from "./simulations/st9";
import Dl1Sim from "./simulations/dl1";
import Dl2Sim from "./simulations/dl2";
import Dl3Sim from "./simulations/dl3";
import Dl4Sim from "./simulations/dl4";
import Dl5Sim from "./simulations/dl5";
import Dl6Sim from "./simulations/dl6";
import Dl7Sim from "./simulations/dl7";
import Dl8Sim from "./simulations/dl8";
import Dl9Sim from "./simulations/dl9";
import DlAutoencoderSim from "./simulations/dl_ae";
import { Ml1Sim } from "./simulations/ml1";
import { Ml4Sim } from "./simulations/ml4";
import { Ml6Sim } from "./simulations/ml6";
import { Ml7Sim } from "./simulations/ml7";
import { Ml2Sim } from "./simulations/ml2";
import { Ml3Sim } from "./simulations/ml3";
import { Ml5Sim } from "./simulations/ml5";
import { Ml8Sim } from "./simulations/ml8";
import { Ml9Sim } from "./simulations/ml9";
import { Ml10Sim } from "./simulations/ml10";
import { Ml11Sim } from "./simulations/ml11";
import { SearchSim } from "./simulations/ai/SearchSim";
import { Csp } from "./simulations/ai/stage5/experiments/Csp";
import { Fuzzy } from "./simulations/ai/stage5/experiments/Fuzzy";
import { Genetic } from "./simulations/ai/stage5/experiments/Genetic";
import { QlearningSim } from "./simulations/ai/QlearningSim";
import { OcrSim } from "./simulations/ai/OcrSim";
import { Pose } from "./simulations/ai/stage5/experiments/Pose";
import { YoloSim } from "./simulations/ai/YoloSim";
import { Sc1Sim } from "./simulations/sc1";
import { Sc2Sim } from "./simulations/sc2";
import { Sc3Sim } from "./simulations/sc3";
import { Sc4Sim } from "./simulations/sc4";
import { Sc5Sim } from "./simulations/sc5";
import { Sc6Sim } from "./simulations/sc6";

export const simulationRegistry: Record<string, ComponentType> = {
  ma1: Ma1Sim,
  ma2: Ma2Sim,
  ma3: Ma3Sim,
  ma4: Ma4Sim,
  ma5: Ma5Sim,
  ma6: Ma6Sim,
  st1: St1Sim,
  st2: St2Sim,
  st3: St3Sim,
  st4: St4Sim,
  st5: St5Sim,
  st6: St6Sim,
  st7: St7Sim,
  st8: St8Sim,
  st9: St9Sim,
  dl1: Dl1Sim,
  dl2: Dl2Sim,
"dl3": Dl3Sim,
"dl4": Dl4Sim,
"dl5": Dl5Sim,
"dl6": Dl6Sim,
"dl7": Dl7Sim,
"dl8": Dl8Sim,
"dl9": Dl9Sim,
dlae: DlAutoencoderSim,
ml1: Ml1Sim,
ml2: Ml2Sim,
ml3: Ml3Sim,
ml4: Ml4Sim,
ml5: Ml5Sim,
ml6: Ml6Sim,
ml7: Ml7Sim,
ml8: Ml8Sim,
ml9: Ml9Sim,
ml10: Ml10Sim,
ml11: Ml11Sim,
ai1: SearchSim,
ai2: Csp,
ai3: Fuzzy,
ai4: Genetic,
ai5: QlearningSim,
ai6: OcrSim,
ai7: Pose,
ai8: YoloSim,
sc1: Sc1Sim,
sc2: Sc2Sim,
sc3: Sc3Sim,
sc4: Sc4Sim,
sc5: Sc5Sim,
sc6: Sc6Sim,
};
