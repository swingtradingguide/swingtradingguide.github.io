// Edit these links only. Everything on the page reads from here.
window.STG_CONFIG = {
  whatsappNumber: "917397133633",            // business number, digits only with country code
  whatsappMessage: "Hi, I came from your page. I want to learn swing trading the structured way.",
  whatsappChannel: "https://whatsapp.com/channel/0029VbE4NV7A89Mjhakz8Y45",                        // paste the WhatsApp Channel invite link here
  metaPixelId: "2482065458990092",            // Meta dataset "STG Landing" (Events Manager)
  clarityId: "ze1p6wrgdy",                              // Microsoft Clarity project ID; empty = Clarity off
  marketWidget: "",                   // TradingView free embed (his pick 9 Dec 2026: both): "both", "tape" (ticker tape at the top), "mini" (Sensex mini chart; NSE symbols are denied in free widgets); empty = off. Preview: ?widget=both|tape|mini
  youtube: "https://www.youtube.com/@SwingTradingGuideIN",
  instagram: "https://www.instagram.com/swing_trading._.guide/",
  formEndpoint: "https://script.google.com/macros/s/AKfycbzdmoKSrmfVFQouothzSM2_MHpGsePF-bRV5QVdzBMKBb9Zs0Lm5sOqCmyynPLe0ZgwHw/exec",                           // Apps Script web app /exec URL (see apps-script/Code.gs)
  trialEnds: "2027-01-31",            // one month screener trial sign-up shows until this date (IST); empty = off
  trialEndpoint: "https://script.google.com/macros/s/AKfycbxkRSULWATLQwxj0GhB_3SXFuANh6-yzJfJs0V6xSLYn2qM8PoILXMppeP_xfqtrLSr/exec",   // writes the trial into the Subscriber CRM (master-script/chart_page/Trial.js); empty = off
  trialWhatsapp: "",                 // number that receives "send me my link" after sign-up; empty = whatsappNumber
  resources: [                                // shown after sign-up; PDFs hosted in this repo under /pdf; reversal booklet added when built
    { title: "Retracement Setups Booklet", note: "PDF", url: "https://swingtradingguide.github.io/pdf/STG_Retracement_Booklet.pdf" },
    { title: "Break and Retest Setups Booklet", note: "PDF", url: "https://swingtradingguide.github.io/pdf/STG_Break_and_Retest_Booklet.pdf" }
  ]
};
