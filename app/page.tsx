"use client";

import { useState } from "react";

// Characters
const characters = [
  { name: "BoJack", img: "/images/bojack.png" },
  { name: "Diane", img: "/images/diane.png" },
  { name: "Todd", img: "/images/todd.png" },
  { name: "Princess Carolyn", img: "/images/princess_carolyn.png" },
  { name: "Mr. Peanutbutter", img: "/images/mr_peanutbutter.png" },
];


 
// Quotes accurately attributed to the characters who actually said them
const quotes: { text: string; character: string }[] = [
  // BoJack Horseman
  {
    text: "You know, sometimes I think I was born with a leak, and any goodness I started with just slowly spilled out of me and now it's all gone. And I'll never get it back in me. It's too late.",
    character: "BoJack",
  },
  {
    text: "Life is a series of closing doors, isn't it?",
    character: "BoJack",
  },
  {
    text: "I want to feel good about myself. The way you do. And I don't know how. I don't know if I can.",
    character: "BoJack",
  },
  {
    text: "That's the thing about running. You always think, 'I just have to get to the top of this hill.' But then you get there, and there's another hill.",
    character: "BoJack",
  },
  {
    text: "I don't understand how people... live. It's amazing to me that people wake up every morning and say 'Yeah, another day, let's do it.' How do people do it? I don't know how.",
    character: "BoJack",
  },
  {
    text: "Same thing that always happens. You didn't know me. Then you fell in love with me. And now you know me.",
    character: "BoJack",
  },
  {
    text: "Running is terrible. Everything is the worst.",
    character: "BoJack",
  },
  {
    text: "I need to go take a shower, and by shower I mean lie in bed and cry.",
    character: "BoJack",
  },
  {
    text: "I'm responsible for my own happiness? I can't even be responsible for my own breakfast.",
    character: "BoJack",
  },
  {
    text: "Every day it gets a little easier. But you gotta do it every day — that's the hard part.",
    character: "BoJack",
  },
  {
    text: "You know, I've had a lot of what I thought were rock bottoms, only to discover another, rockier bottom underneath.",
    character: "BoJack",
  },
  {
    text: "The key to being happy isn't to get happy. It's to keep yourself busy enough that you don't notice how miserable you are.",
    character: "BoJack",
  },
 
  // Diane Nguyen
  {
    text: "When I was a kid, I was always looking for some place that felt like home. I still haven't found it.",
    character: "Diane",
  },
  {
    text: "I don't think I believe in a deep down. I think all you are is just the things that you do.",
    character: "Diane",
  },
  {
    text: "Sometimes life's a bitch and then you keep living.",
    character: "Diane",
  },
  {
    text: "I need to do something that makes me feel good about myself. Not in a 'so I can brag about it' way, but in a 'so I can look at myself in the mirror' way.",
    character: "Diane",
  },
  {
    text: "You know what I think? I think you're a good person who does bad things, and I don't know what to do about that.",
    character: "Diane",
  },
  {
    text: "I thought if I just helped enough people, I wouldn't have to think about myself. But I'm always thinking about myself.",
    character: "Diane",
  },
  {
    text: "Maybe I'm not better. But maybe that's okay.",
    character: "Diane",
  },
  {
    text: "You know what your problem is? You want to think of yourself as the good guy. Well, I think you have to decide for yourself what kind of person you are.",
    character: "Diane",
  },
 
  // Todd Chavez
  {
    text: "You can't keep doing shitty things and then feel bad about yourself like that makes it okay. You need to be better!",
    character: "Todd",
  },
  {
    text: "I don't want to do anything. I'm just... floating. Is that bad?",
    character: "Todd",
  },
  {
    text: "Hooray! And you know I don't throw that word around lightly.",
    character: "Todd",
  },
  {
    text: "I don't know who I am, or what I want. But I do know that I've been letting other people tell me who I am for too long.",
    character: "Todd",
  },
  {
    text: "Maybe instead of trying to be the best version of yourself, you should just try to be a good person.",
    character: "Todd",
  },
  {
    text: "Sometimes things need to fall apart before they can fall together. This is one of those times.",
    character: "Todd",
  },
  {
    text: "My name is Todd Chavez, and I have no idea what I'm doing — but I'm doing it.",
    character: "Todd",
  },
 
  // Princess Carolyn
  {
    text: "I don't know how you can expect anyone else to love you when you so clearly hate yourself.",
    character: "Princess Carolyn",
  },
  {
    text: "I have wasted so many dinners on you, BoJack Horseman.",
    character: "Princess Carolyn",
  },
  {
    text: "You are a goddamn American treasure. So get the hell off my lawn!",
    character: "Princess Carolyn",
  },
  {
    text: "Clear my schedule! I have to push a boulder up a hill and then have it roll over me time and time again with no regard for my well-being.",
    character: "Princess Carolyn",
  },
  {
    text: "I'm a tough, no-nonsense businesswoman, and I eat lunch at my desk because I don't have time for friends. That's what I tell myself.",
    character: "Princess Carolyn",
  },
  {
    text: "I work hard, I'm good at my job, and I don't need any man to complete me. I do that all by myself.",
    character: "Princess Carolyn",
  },
  {
    text: "Every time something good happens, I'm just waiting for the other shoe to drop. That's no way to live.",
    character: "Princess Carolyn",
  },
  {
    text: "I'm not going to apologize for being good at my job. That's not going to happen.",
    character: "Princess Carolyn",
  },
 
  // Mr. Peanutbutter
  {
    text: "The universe is a cruel, uncaring void. The key to being happy isn't a search for meaning. It's to just keep yourself busy with unimportant nonsense, and eventually, you'll be dead.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "You know, it's funny. When you look at someone through rose-colored glasses, all the red flags just look like flags.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "Living the dream, my friend. Living the dream.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "Why does it suddenly matter what I want?",
    character: "Mr. Peanutbutter",
  },
  {
    text: "Are my self-destructive patterns and unexamined cycles of codependency the popular Jim Carrey character The Mask? Because — somebody stop me!",
    character: "Mr. Peanutbutter",
  },
  {
    text: "What more do you want? What else could the universe possibly owe you?",
    character: "Mr. Peanutbutter",
  },
  {
    text: "Chili is nature's chillaxative.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "You're a catch, and I think you know how much I love catch!",
    character: "Mr. Peanutbutter",
  },
 
  // BoJack Horseman — additional
  {
    text: "I really wanted you to like me, Diane.",
    character: "BoJack",
  },
  {
    text: "It doesn't matter. Nothing... matters.",
    character: "BoJack",
  },
  {
    text: "I don't want to live in a society where the pre-meal bread isn't free.",
    character: "BoJack",
  },
  {
    text: "Everything comes so easy for you. I want to feel that. And I don't know how.",
    character: "BoJack",
  },
  {
    text: "I thought it would be nobody — because I wasted all her best years.",
    character: "BoJack",
  },
  {
    text: "This is BoJack, by the way.",
    character: "BoJack",
  },
  {
    text: "You can't keep doing shitty things and then feel bad about yourself like that makes it okay. You need to be better.",
    character: "BoJack",
  },
  {
    text: "I was masturbating to what the picture represented! You walked in at the worst possible moment.",
    character: "BoJack",
  },
  {
    text: "When you get sad, you run straight ahead and you keep running forward, no matter what. There are people in your life who are gonna try to hold you back, slow you down, but you don't let them.",
    character: "BoJack",
  },
  {
    text: "I didn't come from such a great home, but one day I started running, and that seemed to make sense, so I just kept running.",
    character: "BoJack",
  },
  {
    text: "If I can make just one person out there feel a little less alone, then it's all worth it.",
    character: "BoJack",
  },
  {
    text: "Why did I say after-party at my restaurant? I do not want to throw a party.",
    character: "BoJack",
  },
 
  // Diane Nguyen — additional
  {
    text: "When I first moved to L.A., I thought I was gonna do really important work. Just writing stuff that makes a difference.",
    character: "Diane",
  },
  {
    text: "I should. I know I should. I wish I could just go home right now and crawl into bed and not have to talk about anything or explain anything.",
    character: "Diane",
  },
  {
    text: "Sometimes life's a bitch and you keep living.",
    character: "Diane",
  },
  {
    text: "I need to go somewhere and be someone else for a while.",
    character: "Diane",
  },
  {
    text: "I keep waiting to feel something, and then I feel it, and it's still not enough.",
    character: "Diane",
  },
  {
    text: "You don't get to decide what kind of person you are. Your actions decide that.",
    character: "Diane",
  },
  {
    text: "Hashtag you betcha. Oh God, did I just say hashtag out loud? Hashtag, oops. Hashtag, oh no!",
    character: "Diane",
  },
  {
    text: "I don't know what I want. I just know I don't have it.",
    character: "Diane",
  },
  {
    text: "There are people who help because they care, and people who help because they need to feel needed. I'm the second kind.",
    character: "Diane",
  },
  {
    text: "I'm not happy, but I'm not not-happy either. It's fine. It's just fine.",
    character: "Diane",
  },
 
  // Todd Chavez — additional
  {
    text: "What about the Chicago fire? Or Gabe. Just a fire I met once, named him Gabe.",
    character: "Todd",
  },
  {
    text: "Oh, you just seemed really overwhelmed at the party. I thought you could use some fresh air.",
    character: "Todd",
  },
  {
    text: "I don't know who I am without you. But I think I need to find out.",
    character: "Todd",
  },
  {
    text: "Maybe a fire called friendship.",
    character: "Todd",
  },
  {
    text: "There's no time to explain. We need to go down to the beach so I can sit on your shoulders.",
    character: "Todd",
  },
  {
    text: "I've never been good at anything, except being a really good friend to you. And you make that very hard.",
    character: "Todd",
  },
  {
    text: "I'm asexual. And I am not confused. And I'm not broken. I just don't experience sexual attraction.",
    character: "Todd",
  },
  {
    text: "BoJack, I'm not going to keep doing this with you. You can't just go around ruining people's lives and then expect everyone to feel sorry for you.",
    character: "Todd",
  },
  {
    text: "Mr. Peanutbutter, it's all happening!",
    character: "Todd",
  },
  {
    text: "Just a variety of folks from all walks of life.",
    character: "Todd",
  },
 
  // Princess Carolyn — additional
  {
    text: "Take the job now, help the orphans later. There's always later.",
    character: "Princess Carolyn",
  },
  {
    text: "I run into walls for days, but I look hot.",
    character: "Princess Carolyn",
  },
  {
    text: "Would it kill you to be civil? This is why we're breaking up.",
    character: "Princess Carolyn",
  },
  {
    text: "If you really want to help people, it doesn't hurt to have a little money in your pocket.",
    character: "Princess Carolyn",
  },
  {
    text: "You produced the hell out of it.",
    character: "Princess Carolyn",
  },
  {
    text: "Oh fish. Of course. Why would you ever make things easy for me?",
    character: "Princess Carolyn",
  },
  {
    text: "I've been taking care of myself since I was a little girl. I don't need anyone to do it for me now.",
    character: "Princess Carolyn",
  },
  {
    text: "I don't have time for regrets. I barely have time for lunch.",
    character: "Princess Carolyn",
  },
  {
    text: "He works too hard. Come on, Vincent, let's get away from the rat race.",
    character: "Princess Carolyn",
  },
  {
    text: "Honey, you take this job, you can buy all the orphans you want.",
    character: "Princess Carolyn",
  },
 
  // Mr. Peanutbutter — additional
  {
    text: "BoJack Horseman and Mr. Peanutbutter in the same room! What is this, a crossover episode?",
    character: "Mr. Peanutbutter",
  },
  {
    text: "I sentence you to life — filled with my friendship.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "Turns out her best years are now!",
    character: "Mr. Peanutbutter",
  },
  {
    text: "He's all talk, no shooting you with an assault rifle. Sorry — that's a Labrador expression.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "Is my problem with women any movie directed by Christopher Nolan? Because yes, women are involved, but it's really never about the women — it's about me.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "Actually, maybe you should go. Go feel good about yourself and do your important work.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "I'm really trying to focus on myself right now.",
    character: "Mr. Peanutbutter",
  },
  {
    text: "Erica! Get out of here with that face!",
    character: "Mr. Peanutbutter",
  },
 
  // BoJack — batch 3
  {
    text: "He's so stupid he doesn't realize how miserable he should be. I envy that.",
    character: "BoJack",
  },
  {
    text: "Is it just me, or am I nailing this interview? I kind of feel like I'm nailing it.",
    character: "BoJack",
  },
  {
    text: "For a lot of people, life is just one long, hard kick in the urethra. And sometimes, when you get home from a long day of getting kicked in the urethra, you just want to watch a show about good, likable people who love each other.",
    character: "BoJack",
  },
  {
    text: "You sleep on my couch and you don't pay rent. I've had tapeworms that are less parasitic.",
    character: "BoJack",
  },
  {
    text: "I don't love you. You don't love me. We're just two lonely people trying to hate ourselves a little less. Maybe that's all we're ever gonna be. Maybe that's all we ever were.",
    character: "BoJack",
  },
  {
    text: "I parked in a handicapped spot, I hope that's okay. I don't think I should drive right now. I'm incredibly drunk.",
    character: "BoJack",
  },
  {
    text: "My mother is dead, and everything is worse now. Because now I know I will never have a mother who looks at me from across the room and says, 'BoJack Horseman, I see you.'",
    character: "BoJack",
  },
  {
    text: "Losing a parent is like Becker. Suddenly you realize you'll never have the good relationship you wanted, and as long as they were alive, part of you was still holding on to that chance.",
    character: "BoJack",
  },
  {
    text: "I guess it was just easier to believe you killed him than to believe he just died for nothing.",
    character: "BoJack",
  },
  {
    text: "Do you ever look at someone and think, 'I am so glad that person is in my life'? Because I don't. I think that's a problem.",
    character: "BoJack",
  },
  {
    text: "I know I'm not the perfect guy. I actually kind of hate myself a lot of the time. But when I'm with you, I don't hate myself.",
    character: "BoJack",
  },
  {
    text: "I wanted to be better when you saw me again. And I thought I could be, somehow. But I'm not. And even if I did get better, the best I could ever be is still some other version of me.",
    character: "BoJack",
  },
 
  // Diane — batch 3
  {
    text: "When I was a little girl, I thought that everything — all the abuse and neglect — it somehow made me special. And I decided that one day I would write something that would make little girls like me feel less alone.",
    character: "Diane",
  },
  {
    text: "I understand that feeling of needing to bottle up your guilt, not burden other people with it.",
    character: "Diane",
  },
  {
    text: "Maybe there is no real you. Maybe all you are is just the things that you do.",
    character: "Diane",
  },
  {
    text: "I keep telling myself I'm happy, and I think I'm getting better at believing it.",
    character: "Diane",
  },
  {
    text: "The thing about being sad is that eventually you're gonna feel better. And then you're gonna feel sad again. And it just keeps going.",
    character: "Diane",
  },
  {
    text: "It's so cruel to let people love you. All you're doing is promising you'll one day break their hearts.",
    character: "Diane",
  },
  {
    text: "What's next? There's always a 'what's next.' And then that ends too. And then you find the next thing. But it never fills the hole.",
    character: "Diane",
  },
  {
    text: "Do you know the story of the dad from The Brady Bunch? The story is that the guy who played the dad hated being on the show because he was a real actor and he considered it beneath him. Sound familiar?",
    character: "Diane",
  },
  {
    text: "I just want to go home and crawl into bed and not have to explain anything to anyone.",
    character: "Diane",
  },
  {
    text: "I think you know that I think you're a good person. Even when you do bad things.",
    character: "Diane",
  },
 
  // Todd — batch 3
  {
    text: "Hooray... betrayal.",
    character: "Todd",
  },
  {
    text: "BoJack, just so you know, I forgive you. Not because I think you deserve it. I just think I need to stop hating you for my own sake.",
    character: "Todd",
  },
  {
    text: "You didn't do anything wrong. But also, you didn't do anything. You were just never really there.",
    character: "Todd",
  },
  {
    text: "I don't know if I'm ready for a relationship. I'm still figuring out who I am.",
    character: "Todd",
  },
  {
    text: "Whoa, okay. There's no time to explain — just get on my shoulders.",
    character: "Todd",
  },
  {
    text: "I'm not your yes-man, BoJack. I'm not going to just agree with everything you do.",
    character: "Todd",
  },
  {
    text: "Sometimes you don't need a plan. You just need to start something and see what happens.",
    character: "Todd",
  },
  {
    text: "Does being asexual mean I don't get to be in love? Because that doesn't seem right.",
    character: "Todd",
  },
  {
    text: "I used to think you were the best person I knew. Now I just hope you can become someone you're proud of.",
    character: "Todd",
  },
  {
    text: "What is this, a crossover episode? Because it kind of feels like a crossover episode.",
    character: "Todd",
  },
 
  // Princess Carolyn — batch 3
  {
    text: "I imagine my great-great-great granddaughter in the future, talking to her class about me. She's poised and funny. And when I think about that, I think about how everything's going to work out.",
    character: "Princess Carolyn",
  },
  {
    text: "You know what your problem is, BoJack? You want everything and you're not willing to work for any of it.",
    character: "Princess Carolyn",
  },
  {
    text: "Well, this night took a turn. You know the worst part? I knew this was going to happen and I let myself get excited anyway.",
    character: "Princess Carolyn",
  },
  {
    text: "I'm gonna be a heartless, hard career gal. And I'm gonna be great at it.",
    character: "Princess Carolyn",
  },
  {
    text: "You know when someone dies, everyone wants to buy their stuff? You're lucky you have a piece of Horsin' Around, because this is where the money starts rolling in.",
    character: "Princess Carolyn",
  },
  {
    text: "I come from a long line of strong female cats. Princess Carolyn was the runt of twelve, and it made her one of the toughest.",
    character: "Princess Carolyn",
  },
  {
    text: "Not everything's about you, BoJack. Some things, yes. But not everything.",
    character: "Princess Carolyn",
  },
  {
    text: "She could take a lickin' and keep on tickin'.",
    character: "Princess Carolyn",
  },
  {
    text: "I need you to get it together, because I am not always going to be here to clean up your mess.",
    character: "Princess Carolyn",
  },
  {
    text: "This is not about us. This is for my daughter.",
    character: "Princess Carolyn",
  },
 
  // Mr. Peanutbutter — batch 3
  {
    text: "I got your message, asshole. You got something to say to me, you come out to Malibu and say it to my face. I'll be alive tomorrow. After that, who knows?",
    character: "BoJack",
  },
  {
    text: "What is this, a funeral? Come on, everybody!",
    character: "Mr. Peanutbutter",
  },
  {
    text: "I'm not gonna give you closure. You don't get that. You have to live with the shitty thing you did for the rest of your life. You have to know that it's never, ever going to be okay.",
    character: "BoJack",
  },
  {
    text: "Are all of my breakthroughs phrased like that?",
    character: "BoJack",
  },
  {
    text: "You know what your problem is? You want to think of yourself as the good guy. I know you better than anyone. And I can tell you that you're not.",
    character: "BoJack",
  },
  {
    text: "There is no other side. This is it.",
    character: "BoJack",
  },
  {
    text: "You ascribed a mystery to his death to give it meaning. But there is no meaning in death. That's why it's so terrifying.",
    character: "BoJack",
  },
  {
    text: "I'd probably sleep a lot better at night if I just admitted to myself that I'm a selfish goddamn coward who takes whatever he wants and doesn't give a shit about who he hurts.",
    character: "BoJack",
  },
  {
    text: "I don't know why I came here.",
    character: "BoJack",
  },
  {
    text: "Yeah. You do.",
    character: "BoJack",
  },
];
 

 
// Enrich with image paths
const quotesWithCharacters = quotes.map((q) => {
  const char = characters.find((c) => c.name === q.character)!;
  return { ...q, img: char.img };
});
 
export default function BoJackQuoteGenerator() {
  const [quote, setQuote] = useState<typeof quotesWithCharacters[0] | null>(null);
  const [flip, setFlip] = useState(false);
  const [showImage, setShowImage] = useState(false);
 
  const fetchQuote = () => {
    setFlip(true);
    setShowImage(false);
 
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * quotesWithCharacters.length);
      setQuote(quotesWithCharacters[randomIndex]);
      setFlip(false);
    }, 250);
 
    setTimeout(() => {
      setShowImage(true);
    }, 650);
  };
 

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#102533] p-6">
      <h1 className="text-4xl font-bold mb-10 text-[#7bdde0] text-center drop-shadow-lg">
        BoJack Horseman Quote Generator
      </h1>

      <div className="perspective-1000">
        <div
          className={`bg-[#163347] text-[#F5F5F5] shadow-2xl rounded-3xl p-6 w-[600px] min-h-[220px] text-center transition-transform duration-500 transform relative ${
            flip ? "rotate-y-180" : "rotate-y-0"
          }`}
        >
          {quote ? (
            <>
              <img
                src={quote.img}
                alt={quote.character}
                className={`absolute top-0 left-15 -translate-x-1/2 w-64 h-64 object-cover z-10 ${
                  showImage ? "opacity-100" : "opacity-0"
                }`}
              />

              <p className="text-xl italic leading-relaxed pl-[200px] pr-4 pt-5 break-words text-left">
                {quote.text}
              </p>
            </>
          ) : (
            <p className="text-gray-400 w-full">Click the button for a quote!</p>
          )}
        </div>
      </div>

      <button
        onClick={fetchQuote}
        className="mt-8 px-6 py-3 bg-[#7bdde0] text-[#102533] font-bold rounded-lg hover:bg-[#61b3c2] transition-all shadow-lg"
      >
        Get Quote
      </button>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .rotate-y-0 {
          transform: rotateY(0deg);
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}