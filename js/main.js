



var paragraph =[]
paragraph.push("The best revenge is massive success.--Frank Sinatra")
paragraph.push("It's not what happens to you, but how you react to it that matters.--Epictetus")
paragraph.push("Do not take life too seriously. You will not get out alive.--Elbert Hubbard")
paragraph.push("You miss 100% of the shots you don't take.--Wayne Gretzy")
paragraph.push("I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me")


function ChangeParagraph(){
    var randomindex = Math.floor( Math.random() * paragraph.length)
    document.getElementById("child").innerText = paragraph[randomindex]
}















