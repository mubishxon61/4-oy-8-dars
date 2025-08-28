import { paper, rock, scissors, lizard, spock } from "./constants.js";

export function checkWinner(ai, player){
    if(ai == player){
        return "Draw";
    }else if (ai == rock && (player == scissors || player == lizard)){
        return "You Lose";
    }else if (ai == scissors && (player == paper || player == lizard) ) {
        return "You Lose";
    }else if (ai == paper && (player == rock || player == spock)){
        return "You Lose";
    }else if (ai == lizard && (player == spock || player == paper)){
        return "You Lose";
    }else if (ai == spock && (player == scissors || player == rock)){
        return "You Lose";
    }else{
        return "You Win";
    }
}

