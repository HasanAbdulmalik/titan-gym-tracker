import flet as ft

# ---------------------------------------------------------
# DATABASE (Online Images)
# ---------------------------------------------------------
EXERCISES = {
    "Pushups": {"src": "https://img.icons8.com/fluency/96/pushups.png", "factor": 0.5},
    "Squats": {"src": "https://img.icons8.com/fluency/96/squats.png", "factor": 0.6},
    "Bench Press": {"src": "https://img.icons8.com/fluency/96/bench-press.png", "factor": 0.8},
    "Deadlift": {"src": "https://img.icons8.com/fluency/96/deadlift.png", "factor": 1.5},
    "Pull-ups": {"src": "https://img.icons8.com/fluency/96/pullups.png", "factor": 1.0},
    "Dumbbell Rows": {"src": "https://img.icons8.com/fluency/96/dumbbell.png", "factor": 0.7},
    "Overhead Press": {"src": "https://img.icons8.com/fluency/96/shoulders.png", "factor": 0.7},
    "Lunges": {"src": "https://img.icons8.com/fluency/96/lunge.png", "factor": 0.5},
    "Burpees": {"src": "https://img.icons8.com/fluency/96/burpee.png", "factor": 1.2},
    "Plank (mins)": {"src": "https://img.icons8.com/fluency/96/plank.png", "factor": 3.0},
    "Bicep Curls": {"src": "https://img.icons8.com/fluency/96/flex-biceps.png", "factor": 0.3},
    "Tricep Dips": {"src": "https://img.icons8.com/fluency/96/triceps.png", "factor": 0.4},
    "Leg Press": {"src": "https://img.icons8.com/fluency/96/leg-press.png", "factor": 0.9},
    "Lat Pulldown": {"src": "https://img.icons8.com/fluency/96/back-muscles.png", "factor": 0.6},
    "Sit-ups": {"src": "https://img.icons8.com/fluency/96/sit-ups.png", "factor": 0.4},
    "Mountain Climbers": {"src": "https://img.icons8.com/fluency/96/climbing.png", "factor": 0.8},
    "Leg Extensions": {"src": "https://img.icons8.com/fluency/96/leg.png", "factor": 0.5},
    "Lateral Raises": {"src": "https://img.icons8.com/fluency/96/shoulders.png", "factor": 0.4},
    "Treadmill (mins)": {"src": "https://img.icons8.com/fluency/96/treadmill.png", "factor": 10.0},
    "Cycling (mins)": {"src": "https://img.icons8.com/fluency/96/cycling-road.png", "factor": 8.0}
}

def main(page: ft.Page):
    # --- 1. VISUAL CONFIGURATION ---
    page.title = "Titan Tracker Pro"
    page.theme_mode = ft.ThemeMode.DARK
    page.padding = 20
    page.scroll = "adaptive"
    page.window_width = 400
    page.window_height = 850
    
    # IMPORT SMART FONTS (Google Fonts)
    page.fonts = {
        "Orbitron": "https://github.com/google/fonts/raw/main/ofl/orbitron/Orbitron-VariableFont_wght.ttf",
        "RobotoMono": "https://github.com/google/fonts/raw/main/apache/robotomono/RobotoMono-VariableFont_wght.ttf"
    }
    
    # THEME COLORS
    NEON_GREEN = "#39FF14"
    NEON_BLUE = "#00F0FF"
    DARK_BG = "#111111"
    CARD_BG = "#1A1A1A"

    # --- 2. STATE ---
    user_stats = {"weight": 0.0, "height": 0.0}
    workout_log = {}

    # --- 3. ANIMATION HELPERS (THE HOVER/GLOW ENGINE) ---
    
    def glow_on_hover(e):
        """Standard Glow for Cards"""
        if e.data == "true":
            # Mouse Enter: Add Neon Shadow + Lighten BG
            e.control.shadow = ft.BoxShadow(blur_radius=20, color=NEON_GREEN, spread_radius=2)
            e.control.border = ft.border.all(1, NEON_GREEN)
            e.control.scale = 1.02 # Slight Zoom
        else:
            # Mouse Exit: Remove effects
            e.control.shadow = None
            e.control.border = ft.border.all(1, "white10")
            e.control.scale = 1.0
        e.control.update()

    def button_glow(e):
        """Stronger Glow for Buttons"""
        if e.data == "true":
            e.control.shadow = ft.BoxShadow(blur_radius=15, color=NEON_BLUE, spread_radius=1)
        else:
            e.control.shadow = None
        e.control.update()

    # --- 4. APP LOGIC ---

    def calculate_bmi(e):
        try:
            if not weight_input.value or not height_input.value: return

            w = float(weight_input.value)
            h = float(height_input.value) / 100 
            
            if h <= 0: return

            bmi = w / (h**2)
            bmi_text.value = f"BMI: {bmi:.1f}"
            
            # Slider Math
            pos = (bmi - 15) / (35 - 15)
            pos = max(0, min(pos, 1)) 
            indicator.left = pos * 280 
            
            if bmi < 18.5:
                status_text.value = "UNDERWEIGHT"
                status_text.color = NEON_BLUE
            elif 18.5 <= bmi < 25:
                status_text.value = "OPTIMAL"
                status_text.color = NEON_GREEN
            elif 25 <= bmi < 30:
                status_text.value = "OVERWEIGHT"
                status_text.color = ft.colors.ORANGE
            else:
                status_text.value = "OBESE"
                status_text.color = ft.colors.RED
                
            page.update()
        except ValueError:
            pass

    def add_exercise(e):
        ex_name = exercise_dropdown.value
        if not ex_name: return
        
        s = sets_input.value if sets_input.value else "1"
        r = reps_input.value if reps_input.value else "1"
        
        if ex_name not in workout_log:
            workout_log[ex_name] = []
        workout_log[ex_name].append({"sets": s, "reps": r})
        
        img_url = EXERCISES[ex_name]["src"]
        
        # --- CREATING THE GLOW CARD ---
        new_card = ft.Container(
            content=ft.Row([
                ft.Image(src=img_url, width=50, height=50, fit=ft.ImageFit.CONTAIN),
                ft.Column([
                    ft.Text(ex_name, weight="bold", size=16, font_family="Orbitron"),
                    ft.Text(f"{s} Sets x {r} Reps", size=12, color="grey", font_family="RobotoMono")
                ], spacing=2),
                ft.Icon(ft.icons.CHECK_CIRCLE, color=NEON_GREEN, size=20)
            ], alignment="spaceBetween"),
            
            # Styling
            padding=10,
            border=ft.border.all(1, "white10"),
            border_radius=10,
            bgcolor=CARD_BG,
            
            # Animation Properties
            animate=ft.animation.Animation(300, "easeOut"),
            animate_scale=ft.animation.Animation(300, "bounceOut"),
            on_hover=glow_on_hover, # <--- THIS ENABLES THE HOVER GLOW
        )
        
        log_column.controls.append(new_card)
        page.update()

    def finish_workout(e):
        if not workout_log: return 
        total_cal = 0
        total_sets = 0
        for name, entries in workout_log.items():
            factor = EXERCISES[name]["factor"]
            for entry in entries:
                total_cal += int(entry["sets"]) * int(entry["reps"]) * factor
                total_sets += int(entry["sets"])

        dlg = ft.AlertDialog(
            title=ft.Text("MISSION ACCOMPLISHED", font_family="Orbitron"),
            content=ft.Column([
                ft.Image(src="https://img.icons8.com/fluency/96/trophy.png", width=80, height=80),
                ft.Text(f"Burned: {total_cal:.1f} kcal", weight="bold", size=18, font_family="RobotoMono"),
                ft.Text(f"Total Sets: {total_sets}", color="grey", font_family="RobotoMono"),
            ], height=200, alignment="center", horizontal_alignment="center"),
            actions=[
                ft.TextButton("EXIT", on_click=lambda e: page.window_close()),
                ft.TextButton("RESUME", on_click=lambda e: page.close(dlg))
            ],
            actions_alignment="center"
        )
        page.open(dlg)
        page.update()

    # --- 5. UI COMPONENTS ---

    header = ft.Row([
        ft.Icon(ft.icons.BOLT, color=NEON_GREEN, size=30),
        ft.Text("TITAN TRACKER", size=28, weight="bold", font_family="Orbitron", color="white")
    ], alignment="center")

    # Helper for Styled Inputs
    def create_input(label):
        return ft.TextField(
            label=label, 
            width=140, 
            keyboard_type="number", 
            on_change=calculate_bmi,
            border_color=NEON_GREEN, 
            text_size=14, 
            border_radius=10,
            focused_border_color=NEON_BLUE,
            focused_border_width=2,
            text_style=ft.TextStyle(font_family="RobotoMono")
        )

    weight_input = create_input("Weight (kg)")
    height_input = create_input("Height (cm)")

    bmi_text = ft.Text("BMI: --", size=20, weight="bold", font_family="Orbitron")
    status_text = ft.Text("---", size=16, weight="bold", font_family="Orbitron")
    
    indicator = ft.Container(width=4, height=25, bgcolor="white", border_radius=2, left=0, animate_position=500)
    bmi_bar = ft.Stack([
        ft.Container(
            width=300, height=25, border_radius=10,
            gradient=ft.LinearGradient(colors=[NEON_BLUE, NEON_GREEN, ft.colors.ORANGE, ft.colors.RED]),
            shadow=ft.BoxShadow(blur_radius=10, color=ft.colors.with_opacity(0.3, NEON_GREEN))
        ),
        indicator
    ], width=300, height=25)

    exercise_dropdown = ft.Dropdown(
        label="Select Exercise",
        options=[ft.dropdown.Option(k) for k in EXERCISES.keys()],
        width=300,
        border_radius=10,
        border_color="white24",
        filled=True,
        bgcolor=CARD_BG,
        focused_border_color=NEON_GREEN,
        text_style=ft.TextStyle(font_family="RobotoMono")
    )
    
    sets_input = ft.TextField(label="Sets", value="3", width=140, keyboard_type="number", border_radius=10, text_style=ft.TextStyle(font_family="RobotoMono"))
    reps_input = ft.TextField(label="Reps", value="10", width=140, keyboard_type="number", border_radius=10, text_style=ft.TextStyle(font_family="RobotoMono"))
    
    # Buttons with Hover Effects
    add_btn = ft.Container(
        content=ft.ElevatedButton("LOG EXERCISE", icon=ft.icons.ADD_CIRCLE, on_click=add_exercise, bgcolor=NEON_GREEN, color="black", width=300, height=50),
        on_hover=button_glow,
        animate=ft.animation.Animation(200, "easeOut"),
        border_radius=20
    )
    
    finish_btn = ft.Container(
        content=ft.ElevatedButton("FINISH WORKOUT", width=300, height=50, on_click=finish_workout, style=ft.ButtonStyle(bgcolor="white", color="black")),
        on_hover=button_glow,
        animate=ft.animation.Animation(200, "easeOut"),
        border_radius=20
    )

    log_column = ft.Column(spacing=10)

    # --- 6. PAGE ASSEMBLY ---
    page.add(
        header,
        ft.Divider(color="white10"),
        
        ft.Text("  BIOSCANNER", size=12, color="grey", font_family="Orbitron"),
        ft.Row([weight_input, height_input], alignment="center"),
        ft.Column([bmi_text, bmi_bar, status_text], horizontal_alignment="center", spacing=8),
        
        ft.Divider(color="white10"),
        
        ft.Text("  PROTOCOL INPUT", size=12, color="grey", font_family="Orbitron"),
        exercise_dropdown,
        ft.Row([sets_input, reps_input], alignment="center"),
        add_btn,
        
        ft.Divider(color="white10"),
        
        ft.Text("  SESSION LOG", size=12, color="grey", font_family="Orbitron"),
        log_column,
        
        ft.Container(height=20),
        finish_btn,
        ft.Container(height=20)
    )

ft.app(target=main)