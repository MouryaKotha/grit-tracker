-- GENERATED FILE. Do not edit by hand. Run `npm run db:seed-sql` to regenerate.
-- Built-in exercise library, template routines and template training plans.

insert into public.exercises (slug, name, description, instructions, tips, primary_muscles, secondary_muscles, equipment, difficulty, mechanic, rep_range_min, rep_range_max, rest_seconds_min, rest_seconds_max) values
  ('barbell-bench-press', 'Barbell Bench Press', 'The primary horizontal press for upper body strength.', array['Lie on the bench with your eyes under the bar and feet flat on the floor.','Grip the bar slightly wider than shoulder width and pull your shoulder blades back and down.','Unrack and lower the bar under control to your lower chest, elbows at roughly 45 degrees.','Press back up until your arms are straight, keeping your upper back tight on the bench.']::text[], array['Keep your wrists stacked over your elbows.','Use a spotter or safety arms for heavy sets.']::text[], array['chest']::text[], array['front_delts','triceps']::text[], 'barbell', 'intermediate', 'compound', 4, 8, 120, 180),
  ('incline-barbell-bench-press', 'Incline Barbell Bench Press', 'Bench press on a 30 to 45 degree incline to bias the upper chest.', array['Set the bench to a 30 to 45 degree incline and lie back with eyes under the bar.','Grip just outside shoulder width and set your shoulder blades.','Lower the bar to the top of your chest just below the collarbone.','Press up and slightly back until your arms lock out over your shoulders.']::text[], array['A lower incline keeps more of the work on the chest instead of the shoulders.']::text[], array['chest']::text[], array['front_delts','triceps']::text[], 'barbell', 'intermediate', 'compound', 6, 10, 120, 180),
  ('dumbbell-bench-press', 'Dumbbell Bench Press', 'Flat press with dumbbells for a longer range of motion and even left to right work.', array['Sit on a flat bench with dumbbells on your thighs, then lie back and bring them to chest level.','Press the dumbbells up over your chest with palms facing forward.','Lower them slowly until you feel a stretch across your chest, elbows slightly tucked.','Press back up, bringing the dumbbells close together at the top without clanking.']::text[], array['Kick the dumbbells up with your knees to get into position safely.']::text[], array['chest']::text[], array['front_delts','triceps']::text[], 'dumbbell', 'beginner', 'compound', 6, 12, 90, 150),
  ('incline-dumbbell-press', 'Incline Dumbbell Press', 'Upper chest press with independent arms.', array['Set the bench to a 30 degree incline and bring the dumbbells to shoulder level.','Press up until your arms are straight over your upper chest.','Lower under control until the dumbbells are level with your chest.','Drive back up, keeping your shoulder blades pinned to the bench.']::text[], '{}'::text[], array['chest']::text[], array['front_delts','triceps']::text[], 'dumbbell', 'beginner', 'compound', 8, 12, 90, 120),
  ('dumbbell-fly', 'Dumbbell Fly', 'Chest isolation that trains the muscle in a deep stretch.', array['Lie flat holding dumbbells over your chest with palms facing each other and a slight bend in the elbows.','Open your arms in a wide arc until you feel a strong stretch in your chest.','Keep the elbow angle fixed as you lower.','Squeeze the dumbbells back together along the same arc.']::text[], array['Choose a weight you can control at the bottom. This is not a pressing movement.']::text[], array['chest']::text[], array['front_delts']::text[], 'dumbbell', 'beginner', 'isolation', 10, 15, 60, 90),
  ('cable-crossover', 'Cable Crossover', 'Constant tension chest fly using a dual cable station.', array['Set both pulleys at shoulder height or above and take a handle in each hand.','Step forward into a split stance with a slight forward lean.','Bring the handles together in front of your lower chest in a hugging motion.','Return slowly until your hands are in line with your shoulders.']::text[], array['Change pulley height to shift emphasis between upper and lower chest.']::text[], array['chest']::text[], array['front_delts']::text[], 'cable', 'beginner', 'isolation', 10, 15, 60, 90),
  ('push-up', 'Push-Up', 'Bodyweight horizontal press that also trains trunk stability.', array['Place your hands slightly wider than your shoulders and extend your legs behind you.','Brace your abs and glutes so your body forms a straight line from head to heels.','Lower until your chest is a few centimetres from the floor, elbows at about 45 degrees.','Push the floor away until your arms are straight.']::text[], array['Elevate your hands on a bench to make it easier, or your feet to make it harder.']::text[], array['chest']::text[], array['front_delts','triceps','abs']::text[], 'bodyweight', 'beginner', 'compound', 8, 20, 60, 90),
  ('machine-chest-press', 'Machine Chest Press', 'Stable pressing pattern that lets you push close to failure safely.', array['Adjust the seat so the handles line up with the middle of your chest.','Sit with your back flat against the pad and grip the handles.','Press forward until your arms are almost straight.','Return slowly until you feel a stretch in your chest.']::text[], '{}'::text[], array['chest']::text[], array['front_delts','triceps']::text[], 'machine', 'beginner', 'compound', 8, 12, 90, 120),
  ('pec-deck', 'Pec Deck', 'Machine fly with a fixed path for steady chest isolation.', array['Adjust the seat so the handles are at chest height.','Grip the handles with a slight bend in your elbows.','Bring the handles together in front of you, squeezing your chest.','Let the handles travel back until you feel a stretch, then repeat.']::text[], '{}'::text[], array['chest']::text[], '{}'::text[], 'machine', 'beginner', 'isolation', 10, 15, 60, 90),
  ('parallel-bar-dip', 'Parallel Bar Dip', 'Bodyweight press for the lower chest and triceps.', array['Support yourself on parallel bars with straight arms.','Lean your torso slightly forward and lower by bending your elbows.','Descend until your upper arms are about parallel to the floor.','Press back up to straight arms.']::text[], array['Stay more upright to shift work toward the triceps.']::text[], array['chest','triceps']::text[], array['front_delts']::text[], 'bodyweight', 'intermediate', 'compound', 6, 12, 90, 120),
  ('conventional-deadlift', 'Conventional Deadlift', 'Full posterior chain lift from the floor.', array['Stand with mid-foot under the bar and feet hip width apart.','Hinge down and grip the bar just outside your legs, shins touching the bar.','Brace, flatten your back and pull the slack out of the bar.','Push the floor away and stand up tall, then lower the bar back down along your legs.']::text[], array['Keep the bar in contact with your legs the whole way.','Reset your brace before every rep.']::text[], array['hamstrings','glutes','lower_back']::text[], array['upper_back','traps','forearms','quads']::text[], 'barbell', 'advanced', 'compound', 3, 6, 180, 300),
  ('barbell-row', 'Barbell Row', 'Bent-over row for upper back thickness and pulling strength.', array['Hold the bar with an overhand grip just outside your knees.','Hinge at the hips until your torso is roughly 45 degrees, back flat.','Row the bar to your lower ribs, driving your elbows back.','Lower under control without letting your chest rise.']::text[], '{}'::text[], array['upper_back','lats']::text[], array['rear_delts','biceps','lower_back']::text[], 'barbell', 'intermediate', 'compound', 6, 10, 90, 150),
  ('pull-up', 'Pull-Up', 'Overhand bodyweight vertical pull.', array['Hang from the bar with an overhand grip slightly wider than your shoulders.','Pull your shoulder blades down, then drive your elbows toward your ribs.','Pull until your chin clears the bar.','Lower all the way to a dead hang under control.']::text[], array['Use a band or the assisted machine until you can do 5 clean reps.']::text[], array['lats']::text[], array['upper_back','biceps','forearms']::text[], 'bodyweight', 'intermediate', 'compound', 5, 12, 90, 150),
  ('chin-up', 'Chin-Up', 'Underhand vertical pull with more biceps involvement.', array['Hang from the bar with palms facing you at shoulder width.','Pull your chest toward the bar, leading with your elbows.','Get your chin over the bar.','Lower to straight arms with control.']::text[], '{}'::text[], array['lats','biceps']::text[], array['upper_back','forearms']::text[], 'bodyweight', 'intermediate', 'compound', 5, 12, 90, 150),
  ('lat-pulldown', 'Lat Pulldown', 'Cable vertical pull that scales to any strength level.', array['Set the thigh pad so your legs are locked in and grip the bar wider than shoulder width.','Lean back slightly and pull the bar toward your upper chest.','Drive your elbows down and back until the bar is just under your chin.','Let the bar rise slowly until your arms are straight and lats are stretched.']::text[], array['Avoid swinging your torso to move the weight.']::text[], array['lats']::text[], array['upper_back','biceps']::text[], 'cable', 'beginner', 'compound', 8, 12, 90, 120),
  ('seated-cable-row', 'Seated Cable Row', 'Horizontal cable pull for mid back thickness.', array['Sit at the row station with feet on the platform and knees slightly bent.','Grab the handle and sit tall with arms extended.','Row the handle to your stomach, squeezing your shoulder blades together.','Return slowly, letting your shoulders reach forward at the end.']::text[], '{}'::text[], array['upper_back','lats']::text[], array['rear_delts','biceps']::text[], 'cable', 'beginner', 'compound', 8, 12, 90, 120),
  ('one-arm-dumbbell-row', 'One-Arm Dumbbell Row', 'Supported single arm row for lats and upper back.', array['Place one knee and hand on a bench, back flat and parallel to the floor.','Hold a dumbbell in the free hand with your arm straight.','Row the dumbbell toward your hip, keeping your elbow close to your side.','Lower until your arm is straight and repeat, then switch sides.']::text[], array['Think about pulling your elbow to your back pocket.']::text[], array['lats','upper_back']::text[], array['rear_delts','biceps']::text[], 'dumbbell', 'beginner', 'compound', 8, 12, 60, 90),
  ('chest-supported-row', 'Chest-Supported Machine Row', 'Row with the torso supported to remove lower back fatigue.', array['Adjust the chest pad so you can just reach the handles with straight arms.','Press your chest into the pad and grip the handles.','Row back until your elbows pass your torso.','Return under control to full arm extension.']::text[], '{}'::text[], array['upper_back']::text[], array['lats','rear_delts','biceps']::text[], 'machine', 'beginner', 'compound', 8, 12, 90, 120),
  ('straight-arm-pulldown', 'Straight-Arm Pulldown', 'Lat isolation with minimal biceps involvement.', array['Attach a straight bar or rope to a high pulley and stand facing it.','Hinge slightly forward with arms straight and hands at eye level.','Sweep the bar down to your thighs, keeping your elbows nearly locked.','Let the bar rise back to eye level slowly.']::text[], '{}'::text[], array['lats']::text[], array['triceps']::text[], 'cable', 'beginner', 'isolation', 10, 15, 60, 90),
  ('inverted-row', 'Inverted Row', 'Bodyweight horizontal pull under a bar or rings.', array['Set a bar at hip height and lie underneath it, gripping slightly wider than shoulders.','Straighten your body from head to heels with heels on the floor.','Pull your chest to the bar, squeezing your shoulder blades.','Lower until your arms are straight.']::text[], array['Bend your knees to make it easier.']::text[], array['upper_back']::text[], array['lats','biceps','rear_delts']::text[], 'bodyweight', 'beginner', 'compound', 8, 15, 60, 90),
  ('barbell-shrug', 'Barbell Shrug', 'Direct trap work with heavy loads.', array['Hold the bar at arm''s length in front of your thighs.','Stand tall and lift your shoulders straight up toward your ears.','Pause for a moment at the top.','Lower slowly to a full stretch.']::text[], array['Do not roll your shoulders. Straight up, straight down.']::text[], array['traps']::text[], array['forearms']::text[], 'barbell', 'beginner', 'isolation', 10, 15, 60, 90),
  ('back-extension', 'Back Extension', 'Hip and spinal extension on a 45 degree bench.', array['Set the pad just below your hip bones and hook your ankles under the rollers.','Cross your arms over your chest and lower your torso toward the floor.','Raise back up until your body forms a straight line.','Avoid arching past neutral at the top.']::text[], array['Hold a plate to your chest to add load.']::text[], array['lower_back','glutes']::text[], array['hamstrings']::text[], 'bodyweight', 'beginner', 'compound', 10, 15, 60, 90),
  ('overhead-press', 'Standing Overhead Press', 'Barbell vertical press for shoulder strength.', array['Hold the bar at collarbone height with a grip just outside shoulder width.','Squeeze your glutes and brace your abs.','Press the bar straight up, moving your head back slightly so it clears your chin.','Lock out overhead with the bar over your mid-foot, then lower to the start.']::text[], '{}'::text[], array['front_delts']::text[], array['side_delts','triceps','abs']::text[], 'barbell', 'intermediate', 'compound', 5, 8, 120, 180),
  ('seated-dumbbell-shoulder-press', 'Seated Dumbbell Shoulder Press', 'Supported overhead press with dumbbells.', array['Sit on a bench set upright and bring the dumbbells to shoulder height.','Press the dumbbells overhead until your arms are straight.','Lower until the dumbbells reach ear level.','Press again without arching your lower back off the pad.']::text[], '{}'::text[], array['front_delts']::text[], array['side_delts','triceps']::text[], 'dumbbell', 'beginner', 'compound', 8, 12, 90, 120),
  ('arnold-press', 'Arnold Press', 'Rotating dumbbell press that covers a long range for the front delts.', array['Sit upright holding dumbbells in front of your shoulders, palms facing you.','Press up while rotating your palms to face forward.','Finish with arms straight overhead.','Reverse the rotation as you lower back to the start.']::text[], '{}'::text[], array['front_delts','side_delts']::text[], array['triceps']::text[], 'dumbbell', 'intermediate', 'compound', 8, 12, 90, 120),
  ('lateral-raise', 'Dumbbell Lateral Raise', 'The main isolation for side delt width.', array['Stand holding dumbbells at your sides with a slight bend in your elbows.','Raise your arms out to the sides, leading with your elbows.','Stop when your arms are parallel to the floor.','Lower slowly over two to three seconds.']::text[], array['Light weight and strict form beat heavy swinging here.']::text[], array['side_delts']::text[], array['traps']::text[], 'dumbbell', 'beginner', 'isolation', 12, 20, 45, 75),
  ('cable-lateral-raise', 'Cable Lateral Raise', 'Single arm lateral raise with tension at the bottom of the range.', array['Set a pulley at its lowest position and stand side-on to it.','Grab the handle with the far hand so the cable crosses in front of your body.','Raise your arm out to the side until it is parallel to the floor.','Lower slowly and repeat, then switch sides.']::text[], '{}'::text[], array['side_delts']::text[], '{}'::text[], 'cable', 'beginner', 'isolation', 12, 20, 45, 75),
  ('rear-delt-fly', 'Bent-Over Rear Delt Fly', 'Dumbbell isolation for the rear delts and upper back.', array['Hinge forward until your torso is nearly parallel to the floor, dumbbells hanging below.','With a soft bend in the elbows, raise the dumbbells out to the sides.','Stop when your arms are in line with your torso.','Lower under control.']::text[], '{}'::text[], array['rear_delts']::text[], array['upper_back']::text[], 'dumbbell', 'beginner', 'isolation', 12, 20, 45, 75),
  ('reverse-pec-deck', 'Reverse Pec Deck', 'Machine rear delt fly with a fixed path.', array['Sit facing the pad with the handles set to the rear position.','Grip the handles with arms straight in front of you at shoulder height.','Sweep your arms back until they are in line with your body.','Return slowly to the start.']::text[], '{}'::text[], array['rear_delts']::text[], array['upper_back']::text[], 'machine', 'beginner', 'isolation', 12, 20, 45, 75),
  ('face-pull', 'Face Pull', 'Rope pull for rear delts and shoulder health.', array['Attach a rope to a pulley at upper chest height and grip it with thumbs toward you.','Step back so the cable is taut and your arms are straight.','Pull the rope toward your face, splitting the ends and driving your elbows high and back.','Return slowly to straight arms.']::text[], '{}'::text[], array['rear_delts']::text[], array['upper_back','traps']::text[], 'cable', 'beginner', 'isolation', 12, 20, 45, 75),
  ('machine-shoulder-press', 'Machine Shoulder Press', 'Stable overhead press for safe high effort sets.', array['Adjust the seat so the handles start at shoulder height.','Sit with your back against the pad and grip the handles.','Press up until your arms are straight.','Lower under control to the start.']::text[], '{}'::text[], array['front_delts']::text[], array['side_delts','triceps']::text[], 'machine', 'beginner', 'compound', 8, 12, 90, 120),
  ('band-pull-apart', 'Band Pull-Apart', 'Light upper back and rear delt work for warm-ups or high rep finishers.', array['Hold a light band in front of you at shoulder height with straight arms.','Pull the band apart by moving your hands out to the sides.','Squeeze your shoulder blades when the band touches your chest.','Return slowly to the start.']::text[], '{}'::text[], array['rear_delts','upper_back']::text[], '{}'::text[], 'band', 'beginner', 'isolation', 15, 25, 30, 60),
  ('barbell-curl', 'Barbell Curl', 'Heavy two-arm biceps curl.', array['Stand holding the bar with an underhand grip at shoulder width.','Keep your elbows at your sides and curl the bar toward your shoulders.','Squeeze at the top without letting your elbows drift forward.','Lower the bar slowly to full arm extension.']::text[], '{}'::text[], array['biceps']::text[], array['forearms']::text[], 'barbell', 'beginner', 'isolation', 8, 12, 60, 90),
  ('dumbbell-curl', 'Dumbbell Curl', 'Classic biceps curl with a supinating grip.', array['Stand with dumbbells at your sides, palms facing your thighs.','Curl up while turning your palms to face the ceiling.','Squeeze at the top with your elbows still by your sides.','Lower slowly while rotating back to the start.']::text[], '{}'::text[], array['biceps']::text[], array['forearms']::text[], 'dumbbell', 'beginner', 'isolation', 8, 15, 60, 90),
  ('hammer-curl', 'Hammer Curl', 'Neutral grip curl for the brachialis and forearms.', array['Hold dumbbells at your sides with palms facing each other.','Curl the dumbbells up while keeping your palms facing in.','Stop just before your forearms are vertical.','Lower under control.']::text[], '{}'::text[], array['biceps','forearms']::text[], '{}'::text[], 'dumbbell', 'beginner', 'isolation', 8, 15, 60, 90),
  ('incline-dumbbell-curl', 'Incline Dumbbell Curl', 'Curl from a stretched position on an incline bench.', array['Set a bench to about 60 degrees and lie back with dumbbells hanging straight down.','Keep your upper arms still and curl the dumbbells up.','Squeeze at the top.','Lower all the way until your arms are straight and biceps are stretched.']::text[], '{}'::text[], array['biceps']::text[], '{}'::text[], 'dumbbell', 'intermediate', 'isolation', 8, 12, 60, 90),
  ('cable-curl', 'Cable Curl', 'Biceps curl with constant cable tension.', array['Attach a straight or EZ bar to a low pulley and grip it underhand.','Stand tall with your elbows at your sides.','Curl the bar to your upper chest.','Lower slowly until your arms are straight.']::text[], '{}'::text[], array['biceps']::text[], array['forearms']::text[], 'cable', 'beginner', 'isolation', 10, 15, 60, 90),
  ('ez-bar-preacher-curl', 'EZ-Bar Preacher Curl', 'Strict curl over a preacher pad that removes momentum.', array['Sit at the preacher bench with the backs of your upper arms on the pad.','Hold the EZ bar on the angled grips with arms nearly straight.','Curl the bar up until your forearms are close to vertical.','Lower slowly, stopping just short of locking out.']::text[], '{}'::text[], array['biceps']::text[], '{}'::text[], 'barbell', 'beginner', 'isolation', 8, 12, 60, 90),
  ('triceps-pushdown', 'Triceps Pushdown', 'Cable elbow extension with a rope or bar.', array['Attach a rope or bar to a high pulley and grip it with elbows at your sides.','Push the attachment down until your arms are straight.','Squeeze your triceps at the bottom.','Let your forearms rise until they pass parallel, keeping your elbows fixed.']::text[], '{}'::text[], array['triceps']::text[], '{}'::text[], 'cable', 'beginner', 'isolation', 10, 15, 60, 90),
  ('overhead-cable-triceps-extension', 'Overhead Cable Triceps Extension', 'Trains the long head of the triceps in a stretched position.', array['Attach a rope to a low or mid pulley and face away from the stack.','Hold the rope behind your head with elbows pointing forward.','Extend your arms until they are straight overhead.','Return slowly until you feel a deep stretch in your triceps.']::text[], '{}'::text[], array['triceps']::text[], '{}'::text[], 'cable', 'beginner', 'isolation', 10, 15, 60, 90),
  ('skull-crusher', 'EZ-Bar Skull Crusher', 'Lying triceps extension with an EZ bar.', array['Lie on a flat bench holding the EZ bar over your chest with arms straight.','Tilt your upper arms slightly back toward your head.','Bend your elbows to lower the bar behind your forehead.','Extend your elbows to return to the start.']::text[], '{}'::text[], array['triceps']::text[], '{}'::text[], 'barbell', 'intermediate', 'isolation', 8, 12, 60, 90),
  ('close-grip-bench-press', 'Close-Grip Bench Press', 'Bench press variation that loads the triceps heavily.', array['Lie on the bench and grip the bar at about shoulder width.','Unrack and lower the bar to your lower chest with elbows close to your body.','Touch lightly and press back up.','Lock out fully at the top.']::text[], '{}'::text[], array['triceps']::text[], array['chest','front_delts']::text[], 'barbell', 'intermediate', 'compound', 6, 10, 90, 150),
  ('dumbbell-overhead-triceps-extension', 'Dumbbell Overhead Triceps Extension', 'Two-hand overhead extension with a single dumbbell.', array['Sit upright holding one dumbbell overhead with both hands under the top plate.','Lower the dumbbell behind your head by bending your elbows.','Keep your elbows pointing forward.','Extend back to straight arms.']::text[], '{}'::text[], array['triceps']::text[], '{}'::text[], 'dumbbell', 'beginner', 'isolation', 10, 15, 60, 90),
  ('dumbbell-wrist-curl', 'Dumbbell Wrist Curl', 'Direct forearm flexor work.', array['Sit with your forearms resting on your thighs, palms up, wrists past your knees.','Let the dumbbells roll down toward your fingertips.','Curl your wrists up as high as possible.','Lower under control.']::text[], '{}'::text[], array['forearms']::text[], '{}'::text[], 'dumbbell', 'beginner', 'isolation', 12, 20, 45, 60),
  ('back-squat', 'Barbell Back Squat', 'The foundational lower body strength lift.', array['Set the bar on your upper back, step out of the rack and stand with feet about shoulder width.','Brace your core and break at the hips and knees together.','Squat down until your hip crease is at or below the top of your knee.','Drive up through your whole foot, keeping your chest up.']::text[], array['Let your knees travel forward over your toes. It is normal and safe.']::text[], array['quads','glutes']::text[], array['adductors','hamstrings','lower_back']::text[], 'barbell', 'intermediate', 'compound', 4, 8, 150, 240),
  ('front-squat', 'Barbell Front Squat', 'Upright squat with the bar on the front of the shoulders.', array['Rest the bar on the front of your shoulders with elbows high.','Stand with feet shoulder width and brace.','Squat down while keeping your torso as upright as possible.','Drive up, leading with your elbows to keep the bar in place.']::text[], '{}'::text[], array['quads']::text[], array['glutes','upper_back','abs']::text[], 'barbell', 'advanced', 'compound', 4, 8, 150, 240),
  ('romanian-deadlift', 'Romanian Deadlift', 'Hip hinge that loads the hamstrings through a long stretch.', array['Stand holding the bar at hip height with an overhand grip.','Soften your knees and push your hips back, sliding the bar down your thighs.','Lower until you feel a strong hamstring stretch, usually just below the knee.','Drive your hips forward to stand back up.']::text[], array['Your back stays flat. Range of motion ends where your hips stop moving back.']::text[], array['hamstrings','glutes']::text[], array['lower_back','forearms']::text[], 'barbell', 'intermediate', 'compound', 6, 10, 120, 180),
  ('dumbbell-romanian-deadlift', 'Dumbbell Romanian Deadlift', 'Hamstring focused hinge with dumbbells.', array['Stand holding dumbbells in front of your thighs.','Push your hips back with soft knees, letting the dumbbells travel down your legs.','Stop when you feel a stretch in your hamstrings.','Squeeze your glutes to return to standing.']::text[], '{}'::text[], array['hamstrings','glutes']::text[], array['lower_back']::text[], 'dumbbell', 'beginner', 'compound', 8, 12, 90, 120),
  ('leg-press', 'Leg Press', 'Machine squat pattern for heavy quad and glute work.', array['Sit in the machine with feet shoulder width on the platform.','Release the safeties and lower the platform by bending your knees.','Go as deep as you can without your lower back rounding off the pad.','Press the platform away without locking your knees hard.']::text[], '{}'::text[], array['quads','glutes']::text[], array['adductors','hamstrings']::text[], 'machine', 'beginner', 'compound', 8, 15, 120, 180),
  ('hack-squat', 'Hack Squat', 'Machine squat that emphasises the quads.', array['Step into the machine with your back against the pad and shoulders under the pads.','Place your feet shoulder width in the middle of the platform.','Release the safeties and squat down as deep as your mobility allows.','Drive back up through your whole foot.']::text[], '{}'::text[], array['quads']::text[], array['glutes']::text[], 'machine', 'intermediate', 'compound', 8, 12, 120, 180),
  ('goblet-squat', 'Goblet Squat', 'Front-loaded squat that teaches good squat mechanics.', array['Hold a dumbbell vertically against your chest with both hands.','Stand with feet slightly wider than shoulder width, toes turned out a little.','Squat down between your knees, keeping your chest tall.','Drive back up to standing.']::text[], '{}'::text[], array['quads','glutes']::text[], array['adductors','abs']::text[], 'dumbbell', 'beginner', 'compound', 8, 15, 90, 120),
  ('bulgarian-split-squat', 'Bulgarian Split Squat', 'Rear-foot elevated single leg squat.', array['Stand in front of a bench and rest the top of one foot on it behind you.','Hold dumbbells at your sides and lower straight down by bending your front knee.','Descend until your back knee is close to the floor.','Drive through your front foot to stand, then switch legs after the set.']::text[], array['A slight forward lean shifts more work to the glutes.']::text[], array['quads','glutes']::text[], array['adductors','hamstrings']::text[], 'dumbbell', 'intermediate', 'compound', 8, 12, 90, 120),
  ('walking-lunge', 'Walking Lunge', 'Travelling lunge for legs and balance.', array['Hold dumbbells at your sides and take a long step forward.','Lower until your back knee nearly touches the floor.','Push off the front foot and bring the back leg through into the next step.','Alternate legs for the prescribed number of total steps.']::text[], '{}'::text[], array['quads','glutes']::text[], array['hamstrings','adductors']::text[], 'dumbbell', 'beginner', 'compound', 10, 16, 90, 120),
  ('step-up', 'Dumbbell Step-Up', 'Single leg step onto a box or bench.', array['Stand facing a box at about knee height holding dumbbells.','Place one whole foot on the box.','Drive through that foot to stand on top of the box.','Step down slowly with the same leg and repeat before switching.']::text[], '{}'::text[], array['quads','glutes']::text[], array['hamstrings']::text[], 'dumbbell', 'beginner', 'compound', 8, 12, 60, 90),
  ('leg-extension', 'Leg Extension', 'Machine quad isolation.', array['Adjust the seat so your knees line up with the machine''s pivot point.','Set the pad just above your ankles.','Extend your knees until your legs are straight.','Lower slowly to the start.']::text[], '{}'::text[], array['quads']::text[], '{}'::text[], 'machine', 'beginner', 'isolation', 10, 15, 60, 90),
  ('lying-leg-curl', 'Lying Leg Curl', 'Prone hamstring curl on a machine.', array['Lie face down with the pad just above your heels and knees just off the bench.','Grip the handles and keep your hips pressed into the pad.','Curl your heels toward your glutes.','Lower under control to straight legs.']::text[], '{}'::text[], array['hamstrings']::text[], array['calves']::text[], 'machine', 'beginner', 'isolation', 10, 15, 60, 90),
  ('seated-leg-curl', 'Seated Leg Curl', 'Seated hamstring curl with the hips flexed for a better stretch.', array['Sit with the lower pad behind your ankles and the thigh pad locked down.','Lean slightly forward and grip the handles.','Curl your heels down and under the seat.','Return slowly until your legs are nearly straight.']::text[], '{}'::text[], array['hamstrings']::text[], '{}'::text[], 'machine', 'beginner', 'isolation', 10, 15, 60, 90),
  ('barbell-hip-thrust', 'Barbell Hip Thrust', 'Heavy glute isolation with the upper back on a bench.', array['Sit with your upper back against a bench and roll a padded bar over your hips.','Plant your feet so your shins are vertical at the top.','Drive through your heels to lift your hips until your torso is level.','Pause, then lower your hips toward the floor.']::text[], array['Tuck your chin and keep your ribs down at lockout.']::text[], array['glutes']::text[], array['hamstrings','quads']::text[], 'barbell', 'intermediate', 'compound', 8, 12, 90, 150),
  ('glute-bridge', 'Glute Bridge', 'Floor-based hip extension for glutes.', array['Lie on your back with knees bent and feet flat, hip width apart.','Press through your heels and lift your hips off the floor.','Squeeze your glutes hard at the top.','Lower slowly to the floor.']::text[], '{}'::text[], array['glutes']::text[], array['hamstrings']::text[], 'bodyweight', 'beginner', 'isolation', 12, 20, 45, 75),
  ('cable-pull-through', 'Cable Pull-Through', 'Hip hinge with a cable for glutes and hamstrings.', array['Attach a rope to a low pulley and stand facing away, rope between your legs.','Walk forward until the cable is taut and hinge at the hips.','Drive your hips forward to stand tall, squeezing your glutes.','Hinge back under control.']::text[], '{}'::text[], array['glutes','hamstrings']::text[], array['lower_back']::text[], 'cable', 'beginner', 'compound', 10, 15, 60, 90),
  ('kettlebell-swing', 'Kettlebell Swing', 'Explosive hip hinge for power and conditioning.', array['Stand with feet slightly wider than hips, kettlebell on the floor in front of you.','Hinge and hike the kettlebell back between your legs.','Snap your hips forward so the bell floats up to chest height.','Let it fall back into the hinge and repeat in a smooth rhythm.']::text[], array['The power comes from your hips, not your arms.']::text[], array['glutes','hamstrings']::text[], array['lower_back','abs','forearms']::text[], 'kettlebell', 'intermediate', 'compound', 12, 20, 60, 90),
  ('standing-calf-raise', 'Standing Calf Raise', 'Machine calf raise with straight knees.', array['Stand on the platform with the balls of your feet on the edge and shoulders under the pads.','Lower your heels as far as you can for a full stretch.','Pause for a second at the bottom.','Rise onto your toes as high as possible.']::text[], '{}'::text[], array['calves']::text[], '{}'::text[], 'machine', 'beginner', 'isolation', 10, 15, 60, 90),
  ('seated-calf-raise', 'Seated Calf Raise', 'Bent-knee calf raise that targets the soleus.', array['Sit with the balls of your feet on the platform and the pad on your lower thighs.','Release the safety and lower your heels for a deep stretch.','Pause at the bottom.','Press up onto your toes and squeeze.']::text[], '{}'::text[], array['calves']::text[], '{}'::text[], 'machine', 'beginner', 'isolation', 12, 20, 45, 75),
  ('adductor-machine', 'Hip Adduction Machine', 'Machine isolation for the inner thighs.', array['Sit in the machine with the pads against the inside of your knees.','Set the start position so you feel a gentle stretch.','Squeeze your legs together.','Return slowly to the start.']::text[], '{}'::text[], array['adductors']::text[], '{}'::text[], 'machine', 'beginner', 'isolation', 12, 20, 45, 75),
  ('plank', 'Plank', 'Isometric trunk hold. Reps are counted in seconds.', array['Rest on your forearms and toes with elbows under your shoulders.','Squeeze your glutes and brace your abs so your body forms a straight line.','Breathe steadily while holding the position.','Stop the set when your hips start to sag.']::text[], '{}'::text[], array['abs']::text[], array['obliques','front_delts']::text[], 'bodyweight', 'beginner', 'isolation', 30, 60, 45, 60),
  ('side-plank', 'Side Plank', 'Lateral trunk hold for the obliques. Reps are counted in seconds per side.', array['Lie on your side and prop yourself up on one forearm, elbow under your shoulder.','Stack your feet and lift your hips until your body is straight.','Hold without letting your hips drop.','Switch sides.']::text[], '{}'::text[], array['obliques']::text[], array['abs','glutes']::text[], 'bodyweight', 'beginner', 'isolation', 20, 45, 45, 60),
  ('hanging-leg-raise', 'Hanging Leg Raise', 'Hanging hip flexion that trains the lower abs hard.', array['Hang from a pull-up bar with straight arms.','Brace and raise your legs by curling your pelvis up.','Lift until your thighs are at least parallel to the floor.','Lower slowly without swinging.']::text[], array['Bend your knees to make it easier.']::text[], array['abs']::text[], array['obliques','forearms']::text[], 'bodyweight', 'intermediate', 'isolation', 8, 15, 60, 90),
  ('cable-crunch', 'Kneeling Cable Crunch', 'Loaded spinal flexion for the abs.', array['Kneel facing a high pulley holding a rope beside your head.','Keep your hips still and crunch your ribs toward your pelvis.','Round your back as you bring your elbows toward your thighs.','Return slowly to the start.']::text[], '{}'::text[], array['abs']::text[], array['obliques']::text[], 'cable', 'beginner', 'isolation', 10, 15, 60, 90),
  ('dead-bug', 'Dead Bug', 'Anti-extension core drill that builds control.', array['Lie on your back with arms pointing at the ceiling and knees bent at 90 degrees.','Press your lower back into the floor.','Slowly extend the opposite arm and leg toward the floor.','Return and switch sides. Each side counts as one rep.']::text[], '{}'::text[], array['abs']::text[], array['obliques']::text[], 'bodyweight', 'beginner', 'isolation', 8, 12, 45, 60),
  ('pallof-press', 'Pallof Press', 'Anti-rotation cable press for the obliques.', array['Set a pulley at chest height and stand side-on, holding the handle at your chest.','Step away until the cable is taut.','Press the handle straight out in front of you and resist the pull.','Bring it back to your chest. Finish the set, then switch sides.']::text[], '{}'::text[], array['obliques']::text[], array['abs']::text[], 'cable', 'beginner', 'isolation', 10, 15, 45, 60),
  ('reverse-crunch', 'Reverse Crunch', 'Floor crunch that curls the pelvis toward the ribs.', array['Lie on your back with knees bent and feet off the floor.','Curl your hips off the floor, bringing your knees toward your chest.','Pause at the top.','Lower your hips slowly.']::text[], '{}'::text[], array['abs']::text[], '{}'::text[], 'bodyweight', 'beginner', 'isolation', 10, 20, 45, 60)
on conflict (slug) do update set name = excluded.name, description = excluded.description, instructions = excluded.instructions, tips = excluded.tips, primary_muscles = excluded.primary_muscles, secondary_muscles = excluded.secondary_muscles, equipment = excluded.equipment, difficulty = excluded.difficulty, mechanic = excluded.mechanic, rep_range_min = excluded.rep_range_min, rep_range_max = excluded.rep_range_max, rest_seconds_min = excluded.rest_seconds_min, rest_seconds_max = excluded.rest_seconds_max;

insert into public.routines (template_key, name, description) values ('fb-a', 'Full Body A', 'Squat, horizontal press and row.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'fb-a');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'fb-a'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('goblet-squat', 0, 3, 8, 12, 120, null),
  ('dumbbell-bench-press', 1, 3, 8, 12, 120, null),
  ('lat-pulldown', 2, 3, 8, 12, 90, null),
  ('dumbbell-romanian-deadlift', 3, 3, 8, 12, 90, null),
  ('lateral-raise', 4, 2, 12, 15, 60, null),
  ('plank', 5, 3, 30, 45, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('fb-b', 'Full Body B', 'Hinge, vertical press and vertical pull.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'fb-b');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'fb-b'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('leg-press', 0, 3, 10, 12, 120, null),
  ('seated-dumbbell-shoulder-press', 1, 3, 8, 12, 90, null),
  ('seated-cable-row', 2, 3, 8, 12, 90, null),
  ('lying-leg-curl', 3, 3, 10, 15, 60, null),
  ('dumbbell-curl', 4, 2, 10, 15, 60, null),
  ('dead-bug', 5, 2, 8, 12, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('fb-c', 'Full Body C', 'Single leg work, incline press and rows.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'fb-c');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'fb-c'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('walking-lunge', 0, 3, 10, 12, 90, null),
  ('incline-dumbbell-press', 1, 3, 8, 12, 90, null),
  ('one-arm-dumbbell-row', 2, 3, 8, 12, 60, null),
  ('glute-bridge', 3, 3, 12, 15, 60, null),
  ('triceps-pushdown', 4, 2, 10, 15, 60, null),
  ('standing-calf-raise', 5, 2, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('bul-upper-a', 'Upper A', 'Horizontal press and pull focus.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'bul-upper-a');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'bul-upper-a'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('dumbbell-bench-press', 0, 3, 8, 12, 120, null),
  ('seated-cable-row', 1, 3, 8, 12, 90, null),
  ('seated-dumbbell-shoulder-press', 2, 3, 8, 12, 90, null),
  ('lat-pulldown', 3, 3, 10, 12, 90, null),
  ('dumbbell-curl', 4, 2, 10, 15, 60, null),
  ('triceps-pushdown', 5, 2, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('bul-lower-a', 'Lower A', 'Squat pattern focus.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'bul-lower-a');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'bul-lower-a'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('goblet-squat', 0, 3, 8, 12, 120, null),
  ('dumbbell-romanian-deadlift', 1, 3, 8, 12, 120, null),
  ('leg-extension', 2, 2, 12, 15, 60, null),
  ('lying-leg-curl', 3, 2, 12, 15, 60, null),
  ('standing-calf-raise', 4, 3, 10, 15, 60, null),
  ('plank', 5, 2, 30, 45, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('bul-upper-b', 'Upper B', 'Vertical press and pull focus.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'bul-upper-b');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'bul-upper-b'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('machine-shoulder-press', 0, 3, 8, 12, 90, null),
  ('lat-pulldown', 1, 3, 8, 12, 90, null),
  ('incline-dumbbell-press', 2, 3, 8, 12, 90, null),
  ('chest-supported-row', 3, 3, 10, 12, 90, null),
  ('lateral-raise', 4, 2, 12, 20, 60, null),
  ('hammer-curl', 5, 2, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('bul-lower-b', 'Lower B', 'Hinge and single leg focus.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'bul-lower-b');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'bul-lower-b'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('leg-press', 0, 3, 10, 15, 120, null),
  ('barbell-hip-thrust', 1, 3, 8, 12, 90, null),
  ('step-up', 2, 2, 8, 12, 60, null),
  ('seated-leg-curl', 3, 3, 10, 15, 60, null),
  ('seated-calf-raise', 4, 3, 12, 20, 45, null),
  ('dead-bug', 5, 2, 8, 12, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('iul-upper-strength', 'Upper Strength', 'Heavy barbell pressing and rowing.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'iul-upper-strength');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'iul-upper-strength'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('barbell-bench-press', 0, 4, 4, 6, 180, null),
  ('barbell-row', 1, 4, 6, 8, 150, null),
  ('overhead-press', 2, 3, 5, 8, 150, null),
  ('pull-up', 3, 3, 6, 10, 120, null),
  ('close-grip-bench-press', 4, 2, 6, 10, 120, null),
  ('barbell-curl', 5, 2, 8, 10, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('iul-lower-strength', 'Lower Strength', 'Heavy squat and hinge.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'iul-lower-strength');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'iul-lower-strength'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('back-squat', 0, 4, 4, 6, 210, null),
  ('romanian-deadlift', 1, 3, 6, 8, 150, null),
  ('leg-press', 2, 3, 8, 10, 120, null),
  ('lying-leg-curl', 3, 3, 8, 12, 90, null),
  ('standing-calf-raise', 4, 4, 8, 12, 60, null),
  ('hanging-leg-raise', 5, 3, 8, 12, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('iul-upper-hypertrophy', 'Upper Hypertrophy', 'Moderate loads, more volume.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'iul-upper-hypertrophy');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'iul-upper-hypertrophy'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('incline-dumbbell-press', 0, 4, 8, 12, 120, null),
  ('lat-pulldown', 1, 4, 8, 12, 90, null),
  ('machine-chest-press', 2, 3, 10, 12, 90, null),
  ('seated-cable-row', 3, 3, 10, 12, 90, null),
  ('cable-lateral-raise', 4, 3, 12, 20, 45, null),
  ('incline-dumbbell-curl', 5, 3, 10, 12, 60, null),
  ('overhead-cable-triceps-extension', 6, 3, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('iul-lower-hypertrophy', 'Lower Hypertrophy', 'Single leg work and isolation volume.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'iul-lower-hypertrophy');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'iul-lower-hypertrophy'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('hack-squat', 0, 4, 8, 12, 150, null),
  ('bulgarian-split-squat', 1, 3, 8, 12, 90, null),
  ('barbell-hip-thrust', 2, 3, 8, 12, 90, null),
  ('leg-extension', 3, 3, 12, 15, 60, null),
  ('seated-leg-curl', 4, 3, 10, 15, 60, null),
  ('seated-calf-raise', 5, 4, 12, 20, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('ppl-push-a', 'Push A', 'Chest led push day.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'ppl-push-a');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'ppl-push-a'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('barbell-bench-press', 0, 4, 5, 8, 180, null),
  ('seated-dumbbell-shoulder-press', 1, 3, 8, 12, 120, null),
  ('incline-dumbbell-press', 2, 3, 8, 12, 90, null),
  ('lateral-raise', 3, 4, 12, 20, 45, null),
  ('triceps-pushdown', 4, 3, 10, 15, 60, null),
  ('overhead-cable-triceps-extension', 5, 2, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('ppl-pull-a', 'Pull A', 'Vertical pull led back day.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'ppl-pull-a');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'ppl-pull-a'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('pull-up', 0, 4, 6, 10, 150, null),
  ('barbell-row', 1, 3, 6, 10, 120, null),
  ('seated-cable-row', 2, 3, 10, 12, 90, null),
  ('face-pull', 3, 3, 12, 20, 45, null),
  ('barbell-curl', 4, 3, 8, 12, 60, null),
  ('hammer-curl', 5, 2, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('ppl-legs-a', 'Legs A', 'Squat led leg day.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'ppl-legs-a');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'ppl-legs-a'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('back-squat', 0, 4, 5, 8, 210, null),
  ('romanian-deadlift', 1, 3, 8, 10, 150, null),
  ('leg-press', 2, 3, 10, 12, 120, null),
  ('lying-leg-curl', 3, 3, 10, 15, 60, null),
  ('standing-calf-raise', 4, 4, 10, 15, 60, null),
  ('cable-crunch', 5, 3, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('ppl-push-b', 'Push B', 'Shoulder led push day.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'ppl-push-b');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'ppl-push-b'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('overhead-press', 0, 4, 5, 8, 180, null),
  ('incline-barbell-bench-press', 1, 3, 6, 10, 150, null),
  ('machine-chest-press', 2, 3, 10, 12, 90, null),
  ('cable-lateral-raise', 3, 4, 12, 20, 45, null),
  ('cable-crossover', 4, 3, 12, 15, 60, null),
  ('skull-crusher', 5, 3, 8, 12, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('ppl-pull-b', 'Pull B', 'Row led back day.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'ppl-pull-b');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'ppl-pull-b'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('conventional-deadlift', 0, 3, 3, 5, 240, null),
  ('lat-pulldown', 1, 3, 8, 12, 90, null),
  ('chest-supported-row', 2, 3, 8, 12, 90, null),
  ('straight-arm-pulldown', 3, 2, 12, 15, 60, null),
  ('reverse-pec-deck', 4, 3, 12, 20, 45, null),
  ('incline-dumbbell-curl', 5, 3, 10, 12, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('ppl-legs-b', 'Legs B', 'Hinge and single leg focused leg day.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'ppl-legs-b');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'ppl-legs-b'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('front-squat', 0, 3, 6, 8, 180, null),
  ('barbell-hip-thrust', 1, 3, 8, 12, 120, null),
  ('bulgarian-split-squat', 2, 3, 8, 12, 90, null),
  ('leg-extension', 3, 3, 12, 15, 60, null),
  ('seated-leg-curl', 4, 3, 10, 15, 60, null),
  ('seated-calf-raise', 5, 4, 12, 20, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('ppl-upper', 'Upper', 'Balanced upper day to round out the week.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'ppl-upper');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'ppl-upper'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('incline-dumbbell-press', 0, 3, 8, 12, 120, null),
  ('one-arm-dumbbell-row', 1, 3, 8, 12, 90, null),
  ('machine-shoulder-press', 2, 3, 10, 12, 90, null),
  ('lat-pulldown', 3, 3, 10, 12, 90, null),
  ('lateral-raise', 4, 3, 12, 20, 45, null),
  ('cable-curl', 5, 2, 10, 15, 60, null),
  ('triceps-pushdown', 6, 2, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('ppl-lower', 'Lower', 'Machine and unilateral leg day.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'ppl-lower');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'ppl-lower'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('hack-squat', 0, 3, 8, 12, 150, null),
  ('dumbbell-romanian-deadlift', 1, 3, 8, 12, 120, null),
  ('walking-lunge', 2, 2, 10, 16, 90, null),
  ('leg-extension', 3, 2, 12, 15, 60, null),
  ('lying-leg-curl', 4, 2, 12, 15, 60, null),
  ('standing-calf-raise', 5, 3, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('arnold-chest-back', 'Chest and Back', 'Antagonist pairing of chest and back.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'arnold-chest-back');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'arnold-chest-back'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('barbell-bench-press', 0, 4, 6, 10, 150, null),
  ('pull-up', 1, 4, 6, 10, 120, null),
  ('incline-dumbbell-press', 2, 3, 8, 12, 90, null),
  ('barbell-row', 3, 3, 8, 10, 90, null),
  ('dumbbell-fly', 4, 3, 10, 15, 60, null),
  ('straight-arm-pulldown', 5, 3, 12, 15, 60, null),
  ('hanging-leg-raise', 6, 3, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('arnold-shoulders-arms', 'Shoulders and Arms', 'Delts, biceps and triceps.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'arnold-shoulders-arms');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'arnold-shoulders-arms'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('overhead-press', 0, 4, 6, 10, 150, null),
  ('arnold-press', 1, 3, 8, 12, 90, null),
  ('lateral-raise', 2, 4, 12, 20, 45, null),
  ('rear-delt-fly', 3, 3, 12, 20, 45, null),
  ('barbell-curl', 4, 3, 8, 12, 60, null),
  ('skull-crusher', 5, 3, 8, 12, 60, null),
  ('incline-dumbbell-curl', 6, 3, 10, 12, 60, null),
  ('triceps-pushdown', 7, 3, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('arnold-legs', 'Legs', 'Quads, hamstrings, glutes and calves.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'arnold-legs');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'arnold-legs'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('back-squat', 0, 4, 6, 10, 180, null),
  ('romanian-deadlift', 1, 3, 8, 10, 150, null),
  ('leg-press', 2, 3, 10, 15, 120, null),
  ('leg-extension', 3, 3, 12, 15, 60, null),
  ('lying-leg-curl', 4, 3, 10, 15, 60, null),
  ('standing-calf-raise', 5, 4, 10, 15, 60, null),
  ('cable-crunch', 6, 3, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('adv-chest', 'Chest', 'High volume chest with a little triceps.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'adv-chest');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'adv-chest'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('incline-barbell-bench-press', 0, 4, 6, 10, 150, null),
  ('dumbbell-bench-press', 1, 3, 8, 12, 120, null),
  ('machine-chest-press', 2, 3, 10, 12, 90, null),
  ('cable-crossover', 3, 3, 12, 15, 60, null),
  ('pec-deck', 4, 2, 12, 15, 60, null),
  ('parallel-bar-dip', 5, 2, 8, 12, 90, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('adv-back', 'Back', 'Width and thickness.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'adv-back');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'adv-back'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('conventional-deadlift', 0, 3, 3, 5, 240, null),
  ('pull-up', 1, 4, 6, 10, 120, null),
  ('barbell-row', 2, 3, 8, 10, 120, null),
  ('lat-pulldown', 3, 3, 10, 12, 90, null),
  ('chest-supported-row', 4, 3, 10, 12, 90, null),
  ('barbell-shrug', 5, 3, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('adv-legs', 'Legs', 'Squat, hinge and full isolation coverage.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'adv-legs');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'adv-legs'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('back-squat', 0, 4, 5, 8, 210, null),
  ('hack-squat', 1, 3, 8, 12, 150, null),
  ('romanian-deadlift', 2, 3, 8, 10, 150, null),
  ('leg-extension', 3, 3, 12, 15, 60, null),
  ('seated-leg-curl', 4, 3, 10, 15, 60, null),
  ('adductor-machine', 5, 2, 12, 20, 45, null),
  ('standing-calf-raise', 6, 4, 10, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('adv-shoulders', 'Shoulders', 'All three heads of the delts plus traps.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'adv-shoulders');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'adv-shoulders'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('seated-dumbbell-shoulder-press', 0, 4, 8, 12, 120, null),
  ('machine-shoulder-press', 1, 3, 10, 12, 90, null),
  ('lateral-raise', 2, 4, 12, 20, 45, null),
  ('cable-lateral-raise', 3, 3, 12, 20, 45, null),
  ('reverse-pec-deck', 4, 3, 12, 20, 45, null),
  ('face-pull', 5, 3, 15, 20, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('adv-arms', 'Arms', 'Biceps, triceps and forearms.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'adv-arms');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'adv-arms'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('close-grip-bench-press', 0, 3, 6, 10, 120, null),
  ('barbell-curl', 1, 3, 8, 12, 60, null),
  ('skull-crusher', 2, 3, 8, 12, 60, null),
  ('ez-bar-preacher-curl', 3, 3, 10, 12, 60, null),
  ('overhead-cable-triceps-extension', 4, 3, 10, 15, 60, null),
  ('hammer-curl', 5, 3, 10, 15, 60, null),
  ('dumbbell-wrist-curl', 6, 2, 15, 20, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('aphu-upper-power', 'Upper Power', 'Low rep compound pressing and pulling.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'aphu-upper-power');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'aphu-upper-power'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('barbell-bench-press', 0, 4, 3, 5, 210, null),
  ('barbell-row', 1, 4, 4, 6, 180, null),
  ('overhead-press', 2, 3, 4, 6, 180, null),
  ('pull-up', 3, 3, 5, 8, 150, null),
  ('close-grip-bench-press', 4, 2, 6, 8, 120, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('aphu-lower-power', 'Lower Power', 'Low rep squat and deadlift.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'aphu-lower-power');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'aphu-lower-power'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('back-squat', 0, 4, 3, 5, 240, null),
  ('conventional-deadlift', 1, 3, 3, 5, 240, null),
  ('leg-press', 2, 3, 8, 10, 150, null),
  ('lying-leg-curl', 3, 3, 8, 10, 90, null),
  ('standing-calf-raise', 4, 3, 8, 12, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('aphu-back-shoulders', 'Back and Shoulders Hypertrophy', 'High volume pulling and delts.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'aphu-back-shoulders');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'aphu-back-shoulders'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('lat-pulldown', 0, 4, 8, 12, 90, null),
  ('chest-supported-row', 1, 4, 8, 12, 90, null),
  ('one-arm-dumbbell-row', 2, 3, 10, 12, 60, null),
  ('seated-dumbbell-shoulder-press', 3, 3, 8, 12, 90, null),
  ('lateral-raise', 4, 4, 12, 20, 45, null),
  ('reverse-pec-deck', 5, 3, 15, 20, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('aphu-lower-hypertrophy', 'Lower Hypertrophy', 'Moderate to high rep leg volume.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'aphu-lower-hypertrophy');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'aphu-lower-hypertrophy'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('front-squat', 0, 3, 8, 10, 150, null),
  ('bulgarian-split-squat', 1, 3, 10, 12, 90, null),
  ('barbell-hip-thrust', 2, 3, 10, 12, 90, null),
  ('leg-extension', 3, 3, 12, 15, 60, null),
  ('seated-leg-curl', 4, 3, 12, 15, 60, null),
  ('seated-calf-raise', 5, 4, 15, 20, 45, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.routines (template_key, name, description) values ('aphu-chest-arms', 'Chest and Arms Hypertrophy', 'Chest pump plus direct arm work.') on conflict (template_key) do update set name = excluded.name, description = excluded.description;
delete from public.routine_exercises where routine_id = (select id from public.routines where template_key = 'aphu-chest-arms');
insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
select (select id from public.routines where template_key = 'aphu-chest-arms'), e.id, v.pos, v.sets, v.rep_min, v.rep_max, v.rest, v.notes from (values
  ('incline-dumbbell-press', 0, 4, 8, 12, 90, null),
  ('machine-chest-press', 1, 3, 10, 12, 90, null),
  ('cable-crossover', 2, 3, 12, 15, 60, null),
  ('incline-dumbbell-curl', 3, 3, 10, 12, 60, null),
  ('triceps-pushdown', 4, 3, 10, 15, 60, null),
  ('cable-curl', 5, 3, 12, 15, 60, null),
  ('overhead-cable-triceps-extension', 6, 3, 12, 15, 60, null)
) as v(slug, pos, sets, rep_min, rep_max, rest, notes) join public.exercises e on e.slug = v.slug and e.owner_id is null;

insert into public.training_plans (slug, name, summary, description, level, goal) values ('beginner-full-body-3', 'Beginner Full Body', '3 days. Every major muscle group, every session.', 'Three full body sessions on non-consecutive days. Each session covers a squat or hinge, a press, a pull and a little isolation work. Add weight or reps when you hit the top of every rep range.', 'beginner', 'general_fitness') on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;
delete from public.plan_days where plan_id = (select id from public.training_plans where slug = 'beginner-full-body-3');
insert into public.plan_days (plan_id, weekday, routine_id)
select (select id from public.training_plans where slug = 'beginner-full-body-3'), v.weekday, r.id from (values
  (1, 'fb-a'),
  (3, 'fb-b'),
  (5, 'fb-c')
) as v(weekday, key) join public.routines r on r.template_key = v.key;

insert into public.training_plans (slug, name, summary, description, level, goal) values ('beginner-upper-lower-4', 'Beginner Upper / Lower', '4 days. Each muscle trained twice a week with simple, stable lifts.', 'Two upper and two lower sessions per week using mostly dumbbells, cables and machines. A good next step after a full body plan, or a starting point if you can already train four days.', 'beginner', 'build_muscle') on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;
delete from public.plan_days where plan_id = (select id from public.training_plans where slug = 'beginner-upper-lower-4');
insert into public.plan_days (plan_id, weekday, routine_id)
select (select id from public.training_plans where slug = 'beginner-upper-lower-4'), v.weekday, r.id from (values
  (1, 'bul-upper-a'),
  (2, 'bul-lower-a'),
  (4, 'bul-upper-b'),
  (5, 'bul-lower-b')
) as v(weekday, key) join public.routines r on r.template_key = v.key;

insert into public.training_plans (slug, name, summary, description, level, goal) values ('intermediate-upper-lower-4', 'Intermediate Upper / Lower', '4 days. One heavy and one volume session for each half of the body.', 'Strength days built around the barbell bench press, row, squat and Romanian deadlift, paired with hypertrophy days that add volume with dumbbells and machines.', 'intermediate', 'get_stronger') on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;
delete from public.plan_days where plan_id = (select id from public.training_plans where slug = 'intermediate-upper-lower-4');
insert into public.plan_days (plan_id, weekday, routine_id)
select (select id from public.training_plans where slug = 'intermediate-upper-lower-4'), v.weekday, r.id from (values
  (1, 'iul-upper-strength'),
  (2, 'iul-lower-strength'),
  (4, 'iul-upper-hypertrophy'),
  (5, 'iul-lower-hypertrophy')
) as v(weekday, key) join public.routines r on r.template_key = v.key;

insert into public.training_plans (slug, name, summary, description, level, goal) values ('intermediate-ppl-5', 'Intermediate PPL + Upper / Lower', '5 days. Push, pull and legs, then an upper and a lower day.', 'A push, pull, legs block early in the week followed by an upper and a lower session, so every muscle group is trained twice without a sixth day in the gym.', 'intermediate', 'build_muscle') on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;
delete from public.plan_days where plan_id = (select id from public.training_plans where slug = 'intermediate-ppl-5');
insert into public.plan_days (plan_id, weekday, routine_id)
select (select id from public.training_plans where slug = 'intermediate-ppl-5'), v.weekday, r.id from (values
  (1, 'ppl-push-a'),
  (2, 'ppl-pull-a'),
  (3, 'ppl-legs-a'),
  (5, 'ppl-upper'),
  (6, 'ppl-lower')
) as v(weekday, key) join public.routines r on r.template_key = v.key;

insert into public.training_plans (slug, name, summary, description, level, goal) values ('intermediate-ppl-6', 'Intermediate Push / Pull / Legs', '6 days. The full rotation twice, with A and B variations.', 'Push, pull and legs run twice per week. The A days lead with the bench press, pull-up and squat. The B days lead with the overhead press, deadlift and front squat.', 'intermediate', 'build_muscle') on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;
delete from public.plan_days where plan_id = (select id from public.training_plans where slug = 'intermediate-ppl-6');
insert into public.plan_days (plan_id, weekday, routine_id)
select (select id from public.training_plans where slug = 'intermediate-ppl-6'), v.weekday, r.id from (values
  (1, 'ppl-push-a'),
  (2, 'ppl-pull-a'),
  (3, 'ppl-legs-a'),
  (4, 'ppl-push-b'),
  (5, 'ppl-pull-b'),
  (6, 'ppl-legs-b')
) as v(weekday, key) join public.routines r on r.template_key = v.key;

insert into public.training_plans (slug, name, summary, description, level, goal) values ('arnold-split-6', 'Arnold Split', '6 days. Chest and back, shoulders and arms, legs. Twice.', 'The classic antagonist split. Chest is paired with back, shoulders with arms, and legs get their own day. High volume, best suited to people who recover well and can train six days.', 'advanced', 'build_muscle') on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;
delete from public.plan_days where plan_id = (select id from public.training_plans where slug = 'arnold-split-6');
insert into public.plan_days (plan_id, weekday, routine_id)
select (select id from public.training_plans where slug = 'arnold-split-6'), v.weekday, r.id from (values
  (1, 'arnold-chest-back'),
  (2, 'arnold-shoulders-arms'),
  (3, 'arnold-legs'),
  (4, 'arnold-chest-back'),
  (5, 'arnold-shoulders-arms'),
  (6, 'arnold-legs')
) as v(weekday, key) join public.routines r on r.template_key = v.key;

insert into public.training_plans (slug, name, summary, description, level, goal) values ('advanced-body-part-split-5', 'Advanced Body-Part Split', '5 days. One muscle group per session at high volume.', 'Chest, back, legs, shoulders and arms each get a dedicated session. Swap exercises, adjust sets or move days to suit your weak points. Every routine is fully editable once adopted.', 'advanced', 'build_muscle') on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;
delete from public.plan_days where plan_id = (select id from public.training_plans where slug = 'advanced-body-part-split-5');
insert into public.plan_days (plan_id, weekday, routine_id)
select (select id from public.training_plans where slug = 'advanced-body-part-split-5'), v.weekday, r.id from (values
  (1, 'adv-chest'),
  (2, 'adv-back'),
  (3, 'adv-legs'),
  (4, 'adv-shoulders'),
  (5, 'adv-arms')
) as v(weekday, key) join public.routines r on r.template_key = v.key;

insert into public.training_plans (slug, name, summary, description, level, goal) values ('advanced-power-hypertrophy-5', 'Advanced Power and Hypertrophy', '5 days. Two heavy days, three volume days.', 'Low rep upper and lower power sessions early in the week, then three hypertrophy sessions. Built for lifters who want to push strength and size together.', 'advanced', 'get_stronger') on conflict (slug) do update set name = excluded.name, summary = excluded.summary, description = excluded.description, level = excluded.level, goal = excluded.goal;
delete from public.plan_days where plan_id = (select id from public.training_plans where slug = 'advanced-power-hypertrophy-5');
insert into public.plan_days (plan_id, weekday, routine_id)
select (select id from public.training_plans where slug = 'advanced-power-hypertrophy-5'), v.weekday, r.id from (values
  (1, 'aphu-upper-power'),
  (2, 'aphu-lower-power'),
  (4, 'aphu-back-shoulders'),
  (5, 'aphu-lower-hypertrophy'),
  (6, 'aphu-chest-arms')
) as v(weekday, key) join public.routines r on r.template_key = v.key;

