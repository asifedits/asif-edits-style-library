// ============================================================
// Asif Edits Library Guide — training Q&A for the chatbot.
// Source file: asif_edits_library_guide_training.json
// (name, version, rules and all 300 Q&A records below).
// 15 tools/topics x 20 tasks, answers in English, Roman Urdu,
// Urdu and Hindi. The file's answers are built from shared
// task + category sentences, so they are stored once here and
// every record is rebuilt exactly (examples + 4 answers).
// Loaded before app.js; the Guide in app.js asks
// window.asifGuideTrainingMatch(text, language) for a match.
// ============================================================
(function(){
"use strict";
var T={"name":"Asif Edits Library Guide","version":"1.0","language_support":["English","Roman Urdu","Urdu","Hindi"],"description":"Multilingual training knowledge base for a video-editing assistant. Each record has a unique intent, example user phrasings, and language-specific answers.","assistant_rules":["Identify the user's language and answer in that same language.","Use the matching intent and give practical numbered steps where the task needs a procedure.","Do not reuse an identical answer for different intents; adapt the instructions to the exact task, app, platform, and user goal.","If the request is unclear, ask one short question: 'What do you mean?' in the user's language.","If the user says they did not understand, explain again using simpler words, shorter steps, and one action at a time.","Do not invent app features or claim that a button exists in every version; mention that menu names may vary by version.","Ask for the app, device, platform, or export target only when that detail is necessary.","For client work, clarify deliverables, aspect ratio, duration, deadline, revisions, and asset rights before final delivery.","For music, footage, fonts, and templates, remind the user to use assets they have permission to use.","When troubleshooting, ask for the exact error message or a screenshot if the first explanation is not enough."],"total_qa":300,"category_order":["video_editing_fundamentals","capcut","davinci_resolve","premiere_pro","after_effects","canva","google_flow","higgsfield","claude","chatgpt","muse","captions","music_sound","color_grading","export_delivery"],"task_order":["start_a_new_project","organize_media","choose_aspect_ratio","set_frame_rate","make_a_rough_cut","trim_a_clip","add_b_roll","use_transitions","create_a_title","use_keyframes","stabilize_footage","remove_background_noise","sync_external_audio","create_a_proxy_workflow","save_versions","review_pacing","use_masks","blend_graphics","prepare_a_vertical_edit","archive_a_project"],"categories":{"video_editing_fundamentals":{"label":"Video Editing Fundamentals","sentence":"Think in story order: hook, context, main value, and ending.","lang":{"roman_urdu":"Video Editing Fundamentals mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Video Editing Fundamentals میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Video Editing Fundamentals में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"capcut":{"label":"CapCut","sentence":"Use the Media, Audio, Text, Effects, and Export controls in CapCut; menu names can differ by version.","lang":{"roman_urdu":"CapCut mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"CapCut میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"CapCut में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"davinci_resolve":{"label":"DaVinci Resolve","sentence":"Use the Media page to organize, Edit page to assemble, Fairlight for audio, Color for grading, and Deliver for export.","lang":{"roman_urdu":"DaVinci Resolve mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"DaVinci Resolve میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"DaVinci Resolve में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"premiere_pro":{"label":"Premiere Pro","sentence":"Use the Project panel for assets, Source Monitor for selects, Timeline for edits, and Export workspace for delivery.","lang":{"roman_urdu":"Premiere Pro mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Premiere Pro میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Premiere Pro में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"after_effects":{"label":"After Effects","sentence":"Work with compositions and layers; use pre-compositions to group complex elements and save often because effects can be demanding.","lang":{"roman_urdu":"After Effects mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"After Effects میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"After Effects में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"canva":{"label":"Canva","sentence":"Choose a video design, use the timeline for page timing, and keep typography and brand elements consistent across pages.","lang":{"roman_urdu":"Canva mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Canva میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Canva में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"google_flow":{"label":"Google Flow","sentence":"Write one clear scene prompt at a time, specify subject, action, setting, camera, and visual continuity, then review generated results before building the next scene.","lang":{"roman_urdu":"Google Flow mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Google Flow میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Google Flow में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"higgsfield":{"label":"Higgsfield","sentence":"Keep the subject description, visual style, camera direction, and reference assets consistent; check the available model and generation controls before submitting.","lang":{"roman_urdu":"Higgsfield mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Higgsfield میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Higgsfield में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"claude":{"label":"Claude","sentence":"Give Claude the brief, audience, platform, duration, assets, and constraints; ask for a structured plan, then review and test its suggestions in your editing app.","lang":{"roman_urdu":"Claude mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Claude میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Claude में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"chatgpt":{"label":"ChatGPT","sentence":"Provide the goal, audience, platform, duration, available footage, and style references; request a practical checklist or storyboard and verify technical settings in the app.","lang":{"roman_urdu":"ChatGPT mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"ChatGPT میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"ChatGPT में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"muse":{"label":"Muse","sentence":"Start with the brief and available media, define the target format and style, review the proposed edit, and make a manual quality pass before delivery.","lang":{"roman_urdu":"Muse mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Muse میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Muse में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"captions":{"label":"Captions and Subtitles","sentence":"Prioritize accurate wording, readable line length, strong contrast, correct timing, and safe placement.","lang":{"roman_urdu":"Captions and Subtitles mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Captions and Subtitles میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Captions and Subtitles में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"music_sound":{"label":"Music and Sound Design","sentence":"Build a clear dialogue-first mix; use licensed audio, keep effects purposeful, and check the mix on speakers and headphones.","lang":{"roman_urdu":"Music and Sound Design mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Music and Sound Design میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Music and Sound Design में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"color_grading":{"label":"Color Correction and Grading","sentence":"Correct exposure and white balance before applying a creative look; match shots before adding a stylized grade.","lang":{"roman_urdu":"Color Correction and Grading mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Color Correction and Grading میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Color Correction and Grading में काम करते समय पहले छोटा प्रीव्यू देखें।"}},"export_delivery":{"label":"Export and Delivery","sentence":"Confirm the platform, resolution, frame rate, codec, audio, filename, and destination before exporting; inspect the rendered file afterward.","lang":{"roman_urdu":"Export and Delivery mein yeh kaam karte waqt pehle chhota preview dekhein.","urdu":"Export and Delivery میں کام کرتے وقت پہلے مختصر پری ویو دیکھیں۔","hindi":"Export and Delivery में काम करते समय पहले छोटा प्रीव्यू देखें।"}}},"tasks":{"start_a_new_project":{"phrase":"start a new project","steps":["Create a project, choose the correct canvas or sequence size, set the frame rate to match your footage, then save before importing media."]},"organize_media":{"phrase":"organize media","steps":["Create folders for video, audio, images, graphics, and exports.","Rename files clearly, import them, and keep the folder structure unchanged while editing."]},"choose_aspect_ratio":{"phrase":"choose aspect ratio","steps":["Decide where the video will be published.","Use 9:16 for vertical short-form, 16:9 for standard widescreen, and 1:1 for square posts; set the canvas before arranging shots."]},"set_frame_rate":{"phrase":"set frame rate","steps":["Check the source clip properties first.","Match the sequence frame rate to the main footage unless the delivery brief requires a different rate; avoid changing it casually mid-project."]},"make_a_rough_cut":{"phrase":"make a rough cut","steps":["Place the strongest opening shot first, remove pauses and mistakes, arrange the remaining clips in story order, and watch the full cut before adding effects."]},"trim_a_clip":{"phrase":"trim a clip","steps":["Select the clip, move the playhead to the intended cut point, split or drag the edge, then preview the edit to ensure the action and audio remain natural."]},"add_b_roll":{"phrase":"add b-roll","steps":["Place relevant supporting footage above the main video, trim it to the sentence it illustrates, and avoid covering important information on screen."]},"use_transitions":{"phrase":"use transitions","steps":["Start with clean cuts.","Add a transition only when it helps time, place, or mood; keep its duration short and preview it at normal playback speed."]},"create_a_title":{"phrase":"create a title","steps":["Add a text layer, write a short readable phrase, choose a clear font, maintain contrast with the background, and keep the title inside safe margins."]},"use_keyframes":{"phrase":"use keyframes","steps":["Enable keyframes for the property you want to animate, set the starting value, move the playhead, change the value, and preview the motion for smoothness."]},"stabilize_footage":{"phrase":"stabilize footage","steps":["Apply stabilization to a duplicate or test clip, let analysis finish, inspect the edges for warping, and reduce the strength if the image looks unnatural."]},"remove_background_noise":{"phrase":"remove background noise","steps":["Use a gentle noise-reduction tool, listen with headphones, compare before and after, and avoid extreme settings that make speech sound metallic."]},"sync_external_audio":{"phrase":"sync external audio","steps":["Find a clear clap or waveform peak in both recordings, align them, check the start and end for drift, then mute the unwanted camera audio."]},"create_a_proxy_workflow":{"phrase":"create a proxy workflow","steps":["Generate lower-resolution proxy files, link them to the originals, edit with proxies for responsiveness, and switch back to full-resolution media before final export."]},"save_versions":{"phrase":"save versions","steps":["Use versioned project names such as v01, v02, and final_review.","Save major milestones before risky changes and keep source media separate from exports."]},"review_pacing":{"phrase":"review pacing","steps":["Watch without stopping and note any section that feels slow.","Shorten repeated information, vary shot size, and leave enough time for viewers to understand key points."]},"use_masks":{"phrase":"use masks","steps":["Draw or select a mask around the intended area, soften its edge only as needed, track movement if available, and inspect the mask frame by frame near difficult edges."]},"blend_graphics":{"phrase":"blend graphics","steps":["Match the graphic's scale, lighting, and color to the footage.","Use subtle shadows only when needed and check that the design remains legible on a phone."]},"prepare_a_vertical_edit":{"phrase":"prepare a vertical edit","steps":["Set a 9:16 canvas, reframe each shot around the subject, keep faces and captions away from interface overlays, and preview on a phone-sized viewer."]},"archive_a_project":{"phrase":"archive a project","steps":["Collect or consolidate used media when the app supports it, include fonts or assets you are licensed to share, save a project copy, and verify the archive opens."]}},"closing":{"en":"Then play the result from beginning to end and correct any visible or audible issue.","roman_urdu":"Phir video shuru se aakhir tak chala kar ghaltiyan durust karein.","urdu":"پھر ویڈیو شروع سے آخر تک چلا کر نظر آنے والی یا سنائی دینے والی غلطیاں درست کریں۔","hindi":"फिर वीडियो को शुरू से अंत तक चलाकर दिखाई या सुनाई देने वाली गलतियाँ ठीक करें।"}};
function pad2(n){return (n<10?"0":"")+n;}
function buildRecord(cat,task,idx){
  var c=T.categories[cat],t=T.tasks[task];
  return {
    intent:cat+"."+pad2(idx+1)+"."+task,
    examples:{
      en:"How do I "+t.phrase+" in "+c.label+"?",
      roman_urdu:c.label+" mein "+t.phrase+" kaise karun?",
      urdu:c.label+" \u0645\u06cc\u06ba "+t.phrase+" \u06a9\u06cc\u0633\u06d2 \u06a9\u0631\u0648\u06ba\u061f",
      hindi:c.label+" \u092e\u0947\u0902 "+t.phrase+" \u0915\u0948\u0938\u0947 \u0915\u0930\u0942\u0901?",
      wrong_english:"How I can "+t.phrase+" in "+c.label+"?"
    },
    answer_en:t.steps.concat([c.sentence,T.closing.en]).join(" "),
    answer_roman_urdu:t.steps.concat([c.lang.roman_urdu,c.sentence,T.closing.roman_urdu]).join(" "),
    answer_urdu:t.steps.concat([c.lang.urdu,c.sentence,T.closing.urdu]).join(" "),
    answer_hindi:t.steps.concat([c.lang.hindi,c.sentence,T.closing.hindi]).join(" ")
  };
}
var records=[];
T.category_order.forEach(function(cat){
  T.task_order.forEach(function(task,idx){records.push(buildRecord(cat,task,idx));});
});
T.records=records;
window.ASIF_GUIDE_TRAINING=T;
})();

// ============================================================
// Matcher: a training answer is used only on a strong match —
// the tool/topic AND the task must both be in the question
// (English, Roman Urdu, Urdu script or Hindi script words).
// Tool names win over topic names ("keyframes in CapCut for
// captions" is a CapCut answer). No match returns null, so
// style picking, storyboard, learn-flow and the Guide's own
// answers keep working exactly as before.
// ============================================================
(function(){
"use strict";
var T=window.ASIF_GUIDE_TRAINING;
if(!T) return;

// First 10 are tools, last 5 are topics (training file order).
var CATEGORY_WORDS={
  capcut:["capcut","cap cut"],
  davinci_resolve:["davinci resolve","davinci","da vinci","resolve","ڈاونچی","डाविंची"],
  premiere_pro:["premiere pro","premiere","premier pro","پریمیئر","प्रीमियर"],
  after_effects:["after effects","aftereffects","after effect","آفٹر ایفیکٹس","आफ्टर इफेक्ट्स"],
  canva:["canva","کینوا","कैनवा"],
  google_flow:["google flow","flow","گوگل فلو","गूगल फ्लो"],
  higgsfield:["higgsfield","higgs field","ہگز فیلڈ","हिग्सफील्ड"],
  claude:["claude","cloud","کلاؤڈ","क्लॉड"],
  chatgpt:["chatgpt","chat gpt","gpt","چیٹ جی پی ٹی","चैटजीपीटी"],
  muse:["muse","میوز","म्यूज़"],
  captions:["captions and subtitles","captions","caption","subtitles","subtitle","کیپشن","سب ٹائٹل","कैप्शन","सबटाइटल"],
  music_sound:["music and sound design","music sound","sound design","background music","music","bgm","میوزک","موسیقی","म्यूज़िक","संगीत"],
  color_grading:["color correction and grading","color grading","colour grading","color correction","colour correction","color grade","colour grade","grading","lut","کلر گریڈنگ","कलर ग्रेडिंग"],
  export_delivery:["export and delivery","export delivery","export","delivery","ایکسپورٹ","एक्सपोर्ट"],
  video_editing_fundamentals:["video editing fundamentals","editing fundamentals","fundamentals","بنیادی ایڈیٹنگ","एडिटिंग फंडामेंटल्स"]
};
var TASK_WORDS={
  start_a_new_project:["start a new project","start new project","new project","create a project","create project","start project","project start","naya project","نیا پروجیکٹ","नया प्रोजेक्ट"],
  organize_media:["organize media","organise media","organize files","organise files","organize footage","media organize","files organize","folder organize","organize folder","organize project files","میڈیا منظم","मीडिया व्यवस्थित"],
  choose_aspect_ratio:["aspect ratio","choose ratio","ratio choose","ratio set","set ratio","canvas ratio","اسپیکٹ ریشو","आस्पेक्ट रेशियो"],
  set_frame_rate:["frame rate","framerate","set fps","fps set","frame rates","فریم ریٹ","फ्रेम रेट"],
  make_a_rough_cut:["rough cut","رف کٹ","रफ कट"],
  trim_a_clip:["trim a clip","trim clip","trim video","trim","trimming","clip trim","ٹرم","ट्रिम"],
  add_b_roll:["b roll","broll","بی رول","बी रोल"],
  use_transitions:["transitions","transition","ٹرانزیشن","ट्रांज़िशन","ट्रांजिशन"],
  create_a_title:["create a title","create title","add a title","add title","title create","title add","title banana","title banao","title kaise","title lagana","ٹائٹل","टाइटल"],
  use_keyframes:["keyframes","keyframe","کی فریم","कीफ़्रेम","कीफ्रेम"],
  stabilize_footage:["stabilize","stabilise","stabilization","stabilisation","shaky","shake remove","اسٹیبلائز","स्टेबलाइज़"],
  remove_background_noise:["background noise","remove noise","noise remove","noise reduction","reduce noise","shor remove","noise khatam","نوائز","नॉइज़"],
  sync_external_audio:["sync external audio","sync audio","audio sync","external audio","align audio","audio align","waveform align","آڈیو سنک","ऑडियो सिंक"],
  create_a_proxy_workflow:["proxy workflow","proxy","پراکسی","प्रॉक्सी"],
  save_versions:["save versions","save version","project versions","versions save","version save","save v01","ورژن محفوظ","वर्शन सेव"],
  review_pacing:["pacing","pace review","review pace","پیسنگ","पेसिंग"],
  use_masks:["masks","mask","masking","ماسک","मास्क"],
  blend_graphics:["blend graphics","blend graphic","graphics blend","graphic blend","گرافکس بلینڈ","ग्राफ़िक्स ब्लेंड"],
  prepare_a_vertical_edit:["vertical edit","prepare vertical","vertical video edit","vertical editing","9 16 edit","ورٹیکل ایڈٹ","वर्टिकल एडिट"],
  archive_a_project:["archive a project","archive project","project archive","archive","آرکائیو","आर्काइव"]
};

function normalize(s){
  return " "+String(s||"").toLowerCase()
    .replace(/[-_/]+/g," ")
    .replace(/[?!.,;:'"()\[\]{}<>|\\/@#$%^&*+=~`؟،۔॥…–—]+/g," ")
    .replace(/\s+/g," ").trim()+" ";
}
// Best keyword hit in the text: longest phrase wins, then earliest.
function bestHit(text,words){
  var best=null;
  for(var i=0;i<words.length;i++){
    var w=" "+words[i]+" ";
    var at=text.indexOf(w);
    if(at<0) continue;
    var len=words[i].length;
    if(!best||len>best.len||(len===best.len&&at<best.at)) best={len:len,at:at};
  }
  return best;
}
function pickCategory(text){
  var tool=null,topic=null;
  T.category_order.forEach(function(cat,idx){
    var hit=bestHit(text,CATEGORY_WORDS[cat]||[]);
    if(!hit) return;
    var cand={cat:cat,len:hit.len,at:hit.at};
    var slot=idx<10?"tool":"topic";
    var cur=slot==="tool"?tool:topic;
    if(!cur||cand.len>cur.len||(cand.len===cur.len&&cand.at<cur.at)){
      if(slot==="tool") tool=cand; else topic=cand;
    }
  });
  return (tool||topic||{}).cat||null;
}
function pickTask(text){
  var best=null;
  T.task_order.forEach(function(task){
    var hit=bestHit(text,TASK_WORDS[task]||[]);
    if(!hit) return;
    if(!best||hit.len>best.len||(hit.len===best.len&&hit.at<best.at)){
      best={task:task,len:hit.len,at:hit.at};
    }
  });
  return best?best.task:null;
}

window.asifGuideTrainingMatch=function(text,language){
  var norm=normalize(text);
  if(norm.trim().length<3) return null;
  var cat=pickCategory(norm);
  var task=pickTask(norm);
  if(!cat||!task) return null;
  var c=T.categories[cat],t=T.tasks[task];
  var steps=t.steps.slice();
  if(language==="Roman Urdu") steps.push(c.lang.roman_urdu);
  else if(language==="Urdu") steps.push(c.lang.urdu);
  else if(language==="Hindi") steps.push(c.lang.hindi);
  steps.push(c.sentence);
  steps.push(language==="Roman Urdu"?T.closing.roman_urdu
    :language==="Urdu"?T.closing.urdu
    :language==="Hindi"?T.closing.hindi
    :T.closing.en);
  return {
    intent:cat+"."+task,
    category:cat,
    categoryLabel:c.label,
    task:task,
    taskPhrase:t.phrase,
    taskTitle:t.phrase.charAt(0).toUpperCase()+t.phrase.slice(1),
    steps:steps,
    answer:steps.join(" ")
  };
};
})();
