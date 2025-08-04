import { happyQuoteResponses } from "../data/quotes.js";
import { sadQuoteResponses } from "../data/quotes.js";
import { angryQuoteResponses } from "../data/quotes.js";
import { tiredQuoteResponses } from "../data/quotes.js";
import { inLoveQuoteResponses} from "../data/quotes.js";
import { confidentQuoteResponses } from "../data/quotes.js";
import { setUpQuote } from "./set-up-quote.js";

const urlPath = window.location.pathname;

if(urlPath.includes('happy')){
  setUpQuote(happyQuoteResponses);
}else if (urlPath.includes('sad')){
  setUpQuote(sadQuoteResponses);
}else if(urlPath.includes('angry')){
  setUpQuote(angryQuoteResponses);
}else if(urlPath.includes('tired')){
  setUpQuote(tiredQuoteResponses);
}else if(urlPath.includes('inlove')){
  setUpQuote(inLoveQuoteResponses);
}else{
  setUpQuote(confidentQuoteResponses);
}


