import json,re
Q={
"Self-confidence":"""You are allowed to take up space in every room you enter.
Trust the person you are becoming, not the doubts you outgrew.
Your voice matters before anyone applauds it.
Confidence is built by keeping small promises to yourself.
You do not need permission to believe in your own worth.
The version of you that shows up today is already enough to begin.
Quiet confidence outlasts loud certainty.
Stop rehearsing what could go wrong and start trusting what you can handle.
You have survived every hard day so far, and that record is strong.
Walk like someone who has nothing to prove and plenty to give.
Your worth is not a score anyone else gets to keep.
Self-belief is a habit, and today is a good day to practise it.
Speak kindly to yourself; you are listening all day long.
The bravest thing you can wear today is your authentic self.
You are not behind; you are on a path that is entirely your own.
Believe in the effort you are putting in, even when results are slow.
Let your preparation quiet your nerves.
You can be a work in progress and a masterpiece at once.
Do not shrink to make others comfortable.
Your story does not need an editor who has never lived it.
Confidence grows every time you do the thing while afraid.
You are more capable than your inner critic admits.
Hold your head high; you earned this morning.
Choose to be proud of how far you have come, not only how far remains.
The right people will value you without you needing to perform.
Own your strengths without apology and your gaps without shame.
Your presence is a contribution all by itself.
Self-trust is the quiet engine behind every bold move.
Do not wait to feel ready; act and let readiness catch up.
You are the only person who gets to define your limits.
Be gentle with your mistakes and firm with your standards.
There is strength in saying, I may not know yet, but I will learn.
Your uniqueness is not a flaw to fix but a gift to share.
Show up as you are; the right door recognises you.
You have already done hard things, so trust your next step.
Let your actions speak with calm assurance.
Believing in yourself is not arrogance; it is fuel.
The more you honour your own opinion, the clearer your path becomes.
You deserve the good things you are working toward.
Today, decide that you are worth the effort you give to others.
Self-respect is the foundation of every lasting achievement.
Stand tall in the knowledge that you are learning and growing.
You do not have to be perfect to be powerful.
Doubt is a visitor; you do not have to give it a key.
Celebrate being exactly where you are while heading where you want to go.
Your potential is not waiting for approval to begin.""",
"Success":"""Success is a pile of ordinary days done with extraordinary care.
Define winning on your own terms and the race gets lighter.
Progress you can measure beats perfection you can only imagine.
Every expert you admire once started as a beginner with questions.
Aim for work you would be proud to sign.
The finish line is built from the steps you take before you feel ready.
Success is not a moment; it is a direction you keep choosing.
Choose the useful task over the impressive one.
Real achievement is quiet before it is visible.
Do the work that future you will thank you for.
A clear goal turns wandering into progress.
Results follow the people who stay curious and keep adjusting.
Do not measure your morning against someone else's highlight reel.
Winning begins with deciding what is worth your attention.
Great outcomes grow from patient, focused effort.
The goal is not to be busy but to be effective.
Start the project that scares you a little; that is where growth lives.
Success is easier to reach when you help others reach theirs.
Break the mountain into mornings and climb one at a time.
Opportunity favours those who keep their skills sharp.
You become successful the day you start acting like your goals are inevitable.
Make today's effort the reason tomorrow feels easier.
A good plan carried out today beats a perfect plan someday.
Focus on what you can control and let the rest pass by.
Be the person who finishes what they begin.
The best investment you can make is in your own ability.
Excellence is a habit of caring about the details nobody checks.
Your next level is waiting on a decision you are avoiding.
Turn your why into a schedule and your schedule into results.
Failure teaches the lessons that success never has time to.
Success looks different every day, so keep your eyes on your own page.
Win the morning and the day follows.
Do not wait for conditions to be perfect; start with what you have.
Hard work builds the luck that others notice.
Stay hungry for improvement and humble about progress.
The path to accomplishment is paved with unglamorous repetition.
What you finish today becomes the foundation for what you attempt next.
Raise your standards before you raise your goals.
Make the next right move and trust the direction.
Great things rarely announce themselves; they simply get done.
Ask better questions and your answers will take you further.
Let your effort be so consistent that results cannot ignore it.
A small win today is a bridge to a bigger one tomorrow.
Success is often just persistence wearing a better outfit.
Define the outcome, plan the steps, protect the time.
Create the day that your goals deserve.""",
"Discipline":"""Discipline is choosing what you want most over what you want now.
Motivation starts the day; discipline finishes it.
Do it tired, do it unsure, do it anyway.
Your habits are votes for the person you are becoming.
Make the hard thing a routine and it stops being hard.
A schedule is a promise you make to your future self.
Doing the basics well is a superpower.
Every time you follow through, you build your own trust.
Freedom is what discipline buys you later.
Show up for the plan even when the mood does not.
Small commitments honoured daily create unshakable character.
Say no to the easy distraction and yes to the meaningful task.
Self-control is a muscle; today is a chance to train it.
Start with five minutes and let momentum do the rest.
Discipline is quiet; it works while others wait for inspiration.
Protect your focus the way you protect your time.
Strong routines carry you through weak days.
The first action is always the hardest; take it early.
Do what needs doing before you decide how you feel about it.
Make your environment support the person you want to be.
Consistency in the dull moments creates brilliance in the big ones.
Put the important thing first and the rest will find its place.
Build a routine that carries you even when your motivation is away.
One disciplined hour can change the shape of an entire day.
Respect your own deadlines as you would a client's.
Keep the promise you made to yourself last night.
Effort without excuses is the shortest route to change.
Order in your morning creates calm in your mind.
Be firm about your priorities and flexible about the details.
Delay the reward until the work is done and enjoy it twice as much.
Discipline is a form of self-love that looks like hard work.
Start now; the right feeling will arrive halfway through.
Repeat something worthy often enough and it becomes who you are.
The temptation passes; the pride of resisting it stays.
Do the unpleasant task first and the day opens up.
Consistency does not demand intensity, only presence.
Make decisions once, then follow them without renegotiating.
Keep your word to yourself and watch your confidence rise.
Boring routines build remarkable lives.
Your future is shaped by what you do when no one is watching.
Treat your goals like appointments you refuse to miss.
Discipline today means options tomorrow.
Build the habit first; the results will catch up.
A focused mind turns ordinary hours into progress.
Do the work, trust the process, and let time prove it.
Show up, be present, and finish what is in front of you.
Every disciplined choice quietly rewrites your story.""",
"Personal growth":"""Growth begins at the edge of your comfort zone.
Be a little better than you were yesterday; that is the whole plan.
Every mistake is a lesson wearing a disguise.
Change feels uncomfortable because it is real.
Learn something today that your past self did not know.
You are allowed to outgrow old versions of yourself.
Reflection turns experience into wisdom.
Curiosity is the cheapest way to grow.
Let go of who you were so you can meet who you could be.
Progress is not always visible, but it is always happening.
Ask for feedback and treat it as a gift.
Your mind expands every time you try something new.
Healing and growing often look like rest and patience.
Choose the lesson in every setback.
You do not have to fix everything at once; improve one thing today.
Read, listen, wonder, and let your ideas shift.
Becoming is a lifelong project, and you are doing well.
Forgive your past; it taught you what you needed.
Growth asks for honesty first and courage second.
Compare yourself only to who you were yesterday.
The seed does not rush; it simply keeps growing.
Embrace being a beginner again; it keeps you alive.
Every challenge is training for a stronger you.
Replace I cannot with I cannot yet.
Keep a gentle eye on your habits and a kind heart toward your slips.
Stretch your mind just beyond what feels familiar.
Learning never stops being the best use of an hour.
Do something today that your future self will recognise as a turning point.
Let your values guide the changes you make.
Wisdom grows in the pause between feeling and reacting.
Take the lesson, leave the bitterness, and move on lighter.
You are never too old to start a new chapter.
Small shifts in attitude can redirect an entire year.
Be patient with your own timeline; blossoms do not compete.
Seek progress in how you handle things, not only in what you achieve.
New skills are built through awkward first attempts.
Self-awareness is the first step of every real transformation.
Today is practice for the person you are growing into.
Make room for new ideas by releasing old assumptions.
Your best teacher is the experience you were afraid of.
Growth is quiet work done consistently.
Every day offers a chance to be wiser than the day before.
Keep what serves you, release what does not, and keep moving.
Allow yourself to evolve without explaining the change.
Be open to being wrong; it is how you become right.
Plant one good habit today and let it grow.""",
"Positive thinking":"""Start your morning by looking for one thing to be grateful for.
A good attitude does not remove problems, but it makes them lighter.
Choose the thought that moves you forward.
Today holds more possibility than your worries admit.
Where attention goes, energy flows, so aim it kindly.
Smile at the day and watch how it answers.
Optimism is a practical decision, not a mood.
Look for the opportunity hidden inside the inconvenience.
A hopeful mind finds a way where a tired mind finds only walls.
Let gratitude be the first word of your morning.
Replace what if it fails with what if it works.
Happiness often hides in the ordinary moments you almost missed.
You can reset your whole day with one deep breath and one kind thought.
Focus on what is going right and let it grow.
A positive outlook is a gift you give yourself and everyone near you.
The sun rises on a clean page every morning.
Good things are coming to those who keep their hearts open.
Choose calm over chaos and see how the day softens.
Joy is not saved for big events; sprinkle it through small ones.
Your thoughts are the weather inside you; make it sunny on purpose.
Believe that something wonderful can happen today.
Cheerfulness is a skill that grows with practice.
Notice the beauty nearby, and the day feels richer.
You can find light in almost any moment if you look for it.
Every sunrise is a quiet reminder to begin again.
Speak words that lift, starting with the ones you tell yourself.
Gratitude turns what you have into enough.
A kind thought is the best companion for a busy morning.
Even a small step in a hopeful direction counts.
Let your mood be led by your purpose, not by passing circumstances.
Expect a good day and prepare to make it so.
Hope is the quiet voice saying, try again tomorrow.
The glass is neither half full nor half empty; it is yours to refill.
Let go of what you cannot change and cherish what you can.
A grateful heart notices miracles in routine moments.
Good energy begins with a good first hour.
Treat today as a gift you were lucky enough to open.
Perspective is the cheapest and strongest way to feel better.
Warm words and warm light make for a warm start.
There is always something to be thankful for, even on a hard day.
Positivity is not ignoring the storm, but remembering the sky.
Bring a little sunshine to someone else and keep some for yourself.
You are allowed to feel good without a reason.
Greet the morning with openness and it will greet you back.
Happy people are not those with perfect days but those who find the good ones.
Today's mood is yours to design.
Let optimism lead and watch courage follow.""",
"Courage":"""Courage is taking one brave step while your knees still shake.
Fear is a signal that something matters, not a stop sign.
Do the thing; the fear shrinks once you begin.
Bravery is not the absence of worry but the decision to go on.
The door you are afraid to open often leads to your best room.
You will never know your strength until you ask it to carry you.
Take the leap and build your wings on the way down.
Say the honest thing with kindness and let it be enough.
Courage often looks like quietly trying again.
Risk feels uncomfortable because it is the price of growth.
Stand up for what you believe, even if your voice trembles.
You are braver than yesterday's hesitation.
Face the hard conversation; the relief is worth it.
Start before you feel fearless; nobody ever does.
Every bold move begins as a nervous idea.
Be the person who begins, even when the end is unclear.
Your comfort zone is lovely, but nothing grows there.
Courage is a choice you can make again every morning.
Let your dreams be louder than your doubts.
Try the new path; the old one will still be there.
It takes strength to ask for help and wisdom to accept it.
You do not need certainty to take a courageous step.
Walk toward what scares you and discover it is smaller up close.
Brave people are simply those who keep moving while afraid.
Dare to be seen, even when you feel unfinished.
Let your heart lead when your mind hesitates.
Make peace with discomfort; it is the sound of progress.
Open the email, make the call, take the shot.
A moment of bravery can change an entire year.
You are stronger than the story fear is telling.
Meet the day with an open chest and steady breath.
Courage grows each time you use it.
Do not let fear of failing keep you from the chance to fly.
Say yes to the invitation that stretches you.
Be fearless in kindness and bold in honesty.
Your boldest idea deserves a first draft.
Be willing to be a beginner in public.
Hardship asks for courage, and you have more than you think.
Choose growth over comfort one decision at a time.
One brave decision can rewrite your whole season.
Take the first step and let the next one appear.
Stand your ground gently and move forward steadily.
You were made for more than staying small.
Courage is quiet confidence meeting a real challenge.
Do it afraid, learn it brave.
Show up for the dream even when your hands are shaking.
Today, be brave enough to begin.""",
"Consistency":"""Small efforts repeated daily outwork big efforts made rarely.
Consistency turns ordinary actions into extraordinary results.
Show up today, and tomorrow will take care of itself.
The compounding power of habit is the quiet secret behind every master.
Keep going; slow progress is still progress.
A little every day adds up to a lot over time.
The path to mastery is walked one steady step at a time.
Do not wait for a great day; make a good one a habit.
Daily effort is the real shortcut.
A steady pace will outlast a fast start.
Be the kind of person who keeps showing up.
Repetition builds skill, and skill builds confidence.
Even a tiny step forward keeps the streak alive.
Reliability is the foundation of every lasting dream.
Keep the rhythm going when the excitement fades.
Persistence quietly beats talent that quits.
Do something toward your goal every single day, however small.
Your future is shaped by the choices you repeat.
The best results come to those who refuse to stop early.
Missing a day is human; missing two is a choice, so get back today.
Consistency is less about intensity and more about returning.
Build the habit, then let the habit build you.
The compound effect rewards patience.
One more day, one more page, one more step.
Keep planting; harvest time is longer than a season.
Lasting change is built from tiny, repeated decisions.
A steady flame outlasts a sudden blaze.
Trust the process on the days it feels invisible.
Make progress boring and watch it become powerful.
Keep your promises small enough to keep and keep them daily.
Do not underestimate what a year of steady days can create.
Your routine is the quiet architect of your success.
Stay in the game long enough for the luck to find you.
Turn up, even when the work feels ordinary.
Regular effort beats occasional genius.
Keep stacking small wins until they become a mountain.
The secret is not doing more but doing it again.
Each repetition makes the next one easier.
Progress loves a steady heartbeat.
Return to your goal as often as you drift from it.
Anyone can start; the ones who continue are remembered.
Make today count the same way you did yesterday, only a little better.
Stay patient with the process and loyal to the practice.
Keep showing up and the results will show up too.
Day by day, brick by brick, a life is built.
Consistency is the bridge between a goal and a result.""",
"Dreams and ambitions":"""Your dream is not too big; your plan just needs more steps.
Keep dreaming; the world is shaped by people who dared to imagine.
Dream with your eyes open and work with your hands full.
The life you want is built from the choices you make today.
Ambition is the spark; effort is the fire.
Write the goal down and give it a date and a first step.
The future belongs to those who start building it now.
It is okay for your dreams to change as you do.
Aim high; even falling short will take you far.
Your ambition is a compass, not a burden.
Every great thing began as a private idea someone refused to drop.
Give your dream a little time each day and watch it grow.
Dream big, start small, and keep going.
Let your vision pull you forward when the path feels long.
The only wrong dream is the one you never chase.
Protect your goals from the voices that cannot see them.
Imagination is where every achievement begins.
Your dreams are valid even if no one else has seen them yet.
Take the first step toward the life you picture.
Ambition without action is a wish; add action.
Hold your vision gently, but chase it firmly.
Turn what you imagine into something you can do this week.
You are allowed to want more and work toward it.
Today is a perfect day to make progress on a dream.
Dreams do not expire; they wait for your commitment.
Picture where you want to be and walk toward it with purpose.
Chase the goal that excites you and frightens you in equal measure.
Believe the dream was given to you for a reason.
Aim for a life that feels like yours.
The distance between dreaming and doing is a single decision.
Invest in your dream before anyone else does.
Let your goals be bigger than your excuses.
Keep your eyes on the horizon while your feet keep walking.
Dreamers who plan become achievers.
A clear vision makes every step easier to choose.
Start where you stand and build toward where you long to be.
Your ambition is a quiet promise to the person you will become.
There is room in this world for what you hope to create.
Some dreams grow slowly; keep watering yours.
Stay loyal to your goals when the road is quiet.
Set a goal that makes you want to leap out of bed.
Let your dreams give meaning to your mornings.
Do not trade your ambition for approval.
The best time to chase your dream is the part of today that is still unused.
Make a bold plan and then take the first small step.
Your dreams are waiting; go and meet them.
Dream, decide, act, and repeat."""
}
out=[];seen=set();n=1
for c,t in Q.items():
    for l in [x.strip() for x in t.split('\n') if x.strip()]:
        k=re.sub(r'\W+',' ',l.lower()).strip()
        assert k not in seen,l
        seen.add(k);out.append({"id":"q%03d"%n,"category":c,"text":l});n+=1
print(len(out),{c:len([x for x in t.split('\n') if x.strip()]) for c,t in Q.items()})
json.dump(out,open('src/data/quotes.json','w'),ensure_ascii=False,indent=1)
