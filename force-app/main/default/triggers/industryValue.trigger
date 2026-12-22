trigger industryValue on Account (before insert, before update) {
    if(Trigger.New != null){
    industryCalss.assignIndustry(Trigger.New);
        }
}