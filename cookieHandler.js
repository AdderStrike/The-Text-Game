fullCookie = document.cookie;
if (fullCookie.split("; ").length == 1 || fullCookie.split("; ")[1] == "") {
    document.cookie = "~START_CODE~";
}

function startGame() {
    
}

function fullMerge(char_set){
    let char_case = char_set.split(/[()]/)

    char_flag = true;

    char_case.forEach(element => {
        if (char_flag) {

            //if (element = "SHAPE") { /*shapeMerge(element); char_flag = false*/;}
            //else if (element = "WORD")  {/*wordMerge(element); char_flag = false*/;}
            //else if (element = "COLOR") {/*colorMerge(element); char_flag = false*/;}
            //else {

                if (element = "...") { return "…"}

            //}

        }
        else {
            char_flag = true;
        }
    })
}

function cookieHandler(cookie) {
    cookie = cookie.split("; ")[1];
    let cookie_list = cookie.split("~");

   

    let full_cookie_list = [];

    console.log(cookie_list[0]);
    console.log("Got this far!");

    if (cookie_list.length == 1 && cookie_list[0] === "START_CODE") {
        startGame();
        return;
    }

    cookie_list.forEach(element => {
        let chip_list = element.split("`");

        chip_list.forEach(item => {
            full_cookie_list.push(fullMerge(item));
        })
    })
}