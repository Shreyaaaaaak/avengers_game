name = input("Enter your name: ")
print(f"Welcome, {name}, to the AVENGERS game")

answer = input("You've entered the game of AVENGERS. Choose TEAM Iron-man or TEAM Captain America: ").strip().lower()

if answer in ("ironman", "iron man", "team ironman", "team iron man", "team iron-man"):
    print("Good choice. You now have Vision on your team. Your job is to protect the Quinjet from the opponents.")

    answer = input("Fight Cap's team or hold back because he's your friend? ").strip().lower()
    if answer in ("fight him", "fight cap's team", "fight caps team", "fight"):
        print("Hell yeah!! Show them your power and ego.")
    elif answer in ("hold back", "holdback", "hold"):
        print("You lose.")
    else:
        print("Invalid answer")

elif answer in ("captain america", "captainamerica", "team captain america", "team captainamerica"):
    print("Great. Your mission is to get Cap and Bucky to the Quinjet and leave the premises.")

    answer = input("You have to choose between friendships. Do you choose Tony Stark or Bucky? ").strip().lower()
    if answer in ("tony", "tony stark"):
        print("You have now ended the Civil War and sent Bucky to Wakanda. Everyone is happy.")
    elif answer == "bucky":
        print("Your choice has resulted in Civil War. AVENGERS are fighting each other. You have to now take out Bucky safely and leave.")
    else:
        print("Invalid answer")
else:
    print("Not valid")