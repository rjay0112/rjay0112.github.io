//bedroom: sheets, floor
//bath_master: garbage, toilet, sink, shower, floor
//hall: floor, laundry
//bath_main: garbage, toilet, sink, shower, floor
//office: litter, garbage, food
//living_room: floor, recycling, garbage, compost, fridge, oven
//daily = 24, weekly = 168, 2 weeks = 336, monthly = 720

//TO DO
//[DONE]don't restart on page refresh
//[DONE]resize section
//make it look a bit nicer
//[DONE]Add important dates calendar
//[DONE]dark mode
//allow for multi dates
//give shatha a hug
//adjust mappings
//adjust urgency colours
//add anniversary category & colour
//Auto page refresh
//handle trips on calendar split between months
//calendar and events check year not just month/day
//add in remaining birthdays
//change events naming convention

birthdays = [
  [[1, 3, 2026], "Vanessa's Birthday", "Bday"],
  [[1, 12, 2026], "Handsome, smart, lovely husband's Birthday", "Bday"],
  [[1, 12, 2026], "Taylor's Birthday", "Bday"],
  [[1, 24, 2026], "Amal's Birthday", "Bday"],
  [[1, 24, 2026], "Ellie's Birthday", "Bday"],
  [[3, 20, 2026], "Amjad's Birthday", "Bday"],
  [[4, 12, 2026], "Fahed's Birthday", "Bday"],
  [[4, 12, 2026], "Razan's Birthday", "Bday"],
  [[6, 1, 2026], "Andrew's Birthday", "Bday"],
  [[6, 8, 2026], "Andrew's Birthday", "Bday"],
  [[7, 31, 2026], "Krystyna's Birthday", "Bday"],
  [[7, 31, 2026], "Krystyna's Birthday", "Bday"],
  [[7, 31, 2026], "Krystyna's Birthday", "Bday"],
  [[8, 11, 2026], "Rocket Birthday", "Bday"],
  [[8, 18, 2026], "Nick's Birthday", "Bday"],
  [[9, 8, 2026], "Brayden's Birthday", "Bday"],
  [[9, 12, 2026], "Ethan's Birthday", "Bday"],
  [[9, 17, 2026], "Chris's Birthday", "Bday"],
  [[10, 13, 2026], "Sean & Nicole's Anniversary", "Bday"],
  [[10, 22, 2026], "Grandma's Birthday", "Bday"],
  [[10, 25, 2026], "Nicole's Birthday", "Bday"],
  [[10, 26, 2026], "Isla's Birthday", "Bday"],
  [[11, 8, 2026], "Shatha's Birthday", "Bday"],
  [[12, 26, 2026], "Dad Birthday", "Bday"]
]

trips = [
  [[8, 21, 2026, 8, 23, 2026], "Aug 21-23 Andrew Cottage", "Trip"],
  [[9, 3, 2026, 9, 6, 2026], "Sept 3-6 Ottawa Road Trip", "Trip"],
  [[11, 8, 2026, 11, 12, 2026], "The Canadian Toronto-Vancouver Train", "Trip"],
  [[11, 12, 2026, 11, 15, 2026], "Vancouver Explore", "Trip"],
  [[12, 19, 2026, 12, 22, 2026], "New York Holiday Trip", "Trip"]
]

important_dates = [
  [[7, 24, 2026], "Toronto Island Disc Golf", "Event"],
  [[7, 27, 2026], "Heartstopper Trivia Black Sheep 6:30-9:30 pm", "Event"],
  [[7, 28, 2026], "Disney Trivia Hemmingways 6:00-9:30 pm", "Event"],
  [[8, 1, 2026], "Krystyna's Birthday Party 4:00 pm", "Event"],
  [[8, 2, 2026], "Alice Oseman Book Signing Indigo Yorkdale 5:00-6:00 pm", "Event"],
  [[8, 7, 2026], "SpiderMan Movie ??", "Event"],
  [[8,29,2026], "Merrittville Races", "Event"],
  [[8,31,2026], "The EX", "Event"],
  [[9, 7, 2026], "Shatha's First Day of School", "Event"],
  [[9, 22, 2026], "Dodgeball 9pm", "Event"],
  [[9, 25, 2026], "Trivia Boston Pizza Courtney Park 6:30pm", "Event"],
  [[9, 29, 2026], "Dodgeball 9pm", "Event"],
  [[10, 3, 2026], "Tentative FriendsGiving", "Event"],
  [[10, 6, 2026], "Dodgeball 9pm", "Event"],
  [[10, 11, 2026], "anti capitalist book fair", "Event"],
  [[10, 13, 2026], "Dodgeball 8pm", "Event"],
  [[10, 20, 2026], "Dodgeball 8pm", "Event"],
  [[10, 27, 2026], "Dodgeball 8pm", "Event"],
  [[10, 31, 2026], "Pumpkin Carving", "Event"],
  [[11, 3, 2026], "Dodgeball 9pm", "Event"],
  [[11, 4, 2026], "Shatha Birthday Mandarin??", "Event"],
  [[11, 7, 2026], "Family dinner", "Event"],
  [[11, 7, 2026], "The Sugar Post Candy Store!", "Event"],
  [[11, 17, 2026], "Dodgeball 9pm", "Event"],
  [[11, 24, 2026], "Dodgeball 8pm", "Event"],
  [[11, 26, 2026], "Distillery Market Chris/Vanessa 4pm", "Event"],
  [[12, 13, 2026], "Dodgeball Dinner 6:30pm", "Event"],
  [[12, 17, 2026], "Doomsday Scotiabank 7:10pm", "Event"],
  [[12, 26, 2026], "Chris Lego Day", "Event"],
  [[12, 27, 2026], "Team Canada Hockey Watching at Nicoles", "Event"],
  [[12, 30, 2026], "Ikea Chris Vanessa 3pm?", "Event"],
  [[12, 31, 2026], "Nutcracker 11am", "Event"],
  [[12, 31, 2026], "New Years Eves at Krystynas", "Event"]
]

cleaning_durations = [
  ["bedroom_floor",168],
  ["bedroom_sheets",720],
  ["master_bath_garbage",336],
  ["master_bath_toilet",168],
  ["master_bath_sink",336],
  ["master_bath_shower",720],
  ["master_bath_floor",168],
  ["laundry",168],
  ["laundry_basket",168],
  ["hall_floor",168],
  ["main_bath_garbage",336],
  ["main_bath_toilet",168],
  ["main_bath_sink",336],
  ["main_bath_shower",720],
  ["main_bath_floor",168],
  ["office_floor",168],
  ["office_litter",72],
  ["office_garbage",168],
  ["office_feeder_food",336],
  ["office_feeder_mat",72],
  ["living_room_floor",168],
  ["living_room_trash",72],
  ["living_room_fridge",168],
  ["living_room_oven",72],
  ["living_room_dishwasher",72],
  ["living_room_sink",72]
]

windowsRefresh = 0

  console.log("initial_check")
  locations = document.getElementsByClassName("location")
  for (var i=0;i<locations.length;i++){
    cur_values = JSON.parse(localStorage.getItem(locations[i].id))
    if(cur_values==null){
      for (var j=0;j<cleaning_durations.length;j++){
        if(locations[i].id==cleaning_durations[j][0]){
          console.log("match",locations[i].id)
          localStorage.setItem(locations[i].id,JSON.stringify([cleaning_durations[j][1],Date.now()]))
          break
        }
      }
    }
  }
  colourCheck()
  populateUpcomingList()
  populateCalendar()

setInterval(refreshData,60000)//60000

locations = document.getElementsByClassName("location")
for (var i=0;i<locations.length;i++){
  locations[i].addEventListener('click',resetTimer)
}

function resetTimer(){
  console.log("click")
  event.target.style.opacity=0.25
  event.target.style.stroke="forestgreen"
  event.target.style.fill="forestgreen"
  console.log(event.target.id)
  cur_values = JSON.parse(localStorage.getItem(event.target.id))
  cur_values[1] = Date.now()
  localStorage.setItem(event.target.id,JSON.stringify(cur_values))
}

function refreshData(){
  colourCheck()
  populateCalendar()
  populateUpcomingList()
  windowsRefresh++
  if(windowsRefresh>=15){
    window.location.reload()
    windowsRefresh=0
  }
  //console.log(windowsRefresh)
}

function colourCheck(){
  console.log("check")
  locations = document.getElementsByClassName("location")
  for (var i=0;i<locations.length;i++){
    //console.log(locations[i].id)
    cur_values = JSON.parse(localStorage.getItem(locations[i].id))
    elapsed = (Date.now()-cur_values[1])/3600000
    opacity_shift = elapsed/cur_values[0]
    if(opacity_shift>0.25) {
      if(opacity_shift>1){
        opacity_shift=1
        locations[i].style.stroke="Maroon"
        locations[i].style.fill="Maroon"
        locations[i].style.opacity=(opacity_shift-0.25)
      }else{
        locations[i].style.stroke="goldenRod"
        locations[i].style.fill="goldenRod"
        locations[i].style.opacity=(opacity_shift-0.25)
      }
    }else{
      locations[i].style.opacity=0.25-opacity_shift
      locations[i].style.stroke="forestgreen"
      locations[i].style.fill="forestgreen"
    }
  }
}

function calcUpcomingList(listSize){
  let upcomingList = []
  let cur_date = new Date();
  cur_date.setDate(cur_date.getDate()-1)
  let bDay_count = -1
  let trips_count=-1
  let events_count=-1
  for (var i=0;i<birthdays.length;i++){
    if(new Date(cur_date.getFullYear(),birthdays[i][0][0]-1,birthdays[i][0][1])>=cur_date){
      bDay_count = i
      console.log("bDay:"+bDay_count)
      break
    }
  }
  for (var i=0;i<trips.length;i++){
    if(new Date(trips[i][0][2],trips[i][0][0]-1,trips[i][0][1])>=cur_date){
      trips_count = i
      console.log("trips:"+trips_count)
      break
    }
  }
  for (var i=0;i<important_dates.length;i++){
    if(new Date(important_dates[i][0][2],important_dates[i][0][0]-1,important_dates[i][0][1])>=cur_date){
      events_count = i
      console.log("events:"+events_count)
      console.log(cur_date)
      console.log(important_dates[events_count])
      break
    }
  }

  while(upcomingList.length<listSize){
    if(bDay_count<0){
      bDay_date = new Date(cur_date.getFullYear()+1,birthdays[bDay_count][0][0]-1,birthdays[bDay_count][0][1])
      bDay_count=0
    }
    else{
      bDay_date = new Date(cur_date.getFullYear(),birthdays[bDay_count][0][0]-1,birthdays[bDay_count][0][1])
    }
    if (trips_count<0){
      trips_date = new Date(2050,11,31)
    }else{
      trips_date = new Date(trips[trips_count][0][2],trips[trips_count][0][0]-1,trips[trips_count][0][1])
    }
    if (events_count<0){
      events_date = new Date(2050,11,31)
    }else{
      events_date = new Date(important_dates[events_count][0][2],important_dates[events_count][0][0]-1,important_dates[events_count][0][1])
    }
    if (trips_date<events_date && trips_date<bDay_date){
      upcomingList.push(trips[trips_count])
      trips_count=trips_count+1
      if (trips_count==trips.length) {
        trips_count=-1
      }
    }
    else if (events_date<trips_date && events_date<bDay_date){
      upcomingList.push(important_dates[events_count])
      events_count=events_count+1
      if(events_count==important_dates.length){
        events_count=-1
      }
    }
    else {
      upcomingList.push(birthdays[bDay_count])
      bDay_count=bDay_count+1
      if(bDay_count==birthdays.length){
        cur_date.setFullYear(cur_date.getFullYear()+1)
        bDay_count=0
      }
    }

  }
  console.log(upcomingList)
  return upcomingList
}

//13 things
function populateUpcomingList(){
  found_month=false
  month_counter=0
  listItems = document.getElementsByClassName("list_view")[0]
  upcoming_list = calcUpcomingList(listItems.children.length)
  for (var i=0;i<upcoming_list.length;i++){
    event_child=listItems.children[i]
    e_date = event_child.children[0]
    e_text = event_child.children[1]
    e_date.style.borderRadius = "4px"
    if(upcoming_list[i][2]=="Bday"){
      e_date.style.backgroundColor = "#444400"
      e_date.children[1].innerHTML=upcoming_list[i][0][1]
    }
    else if(upcoming_list[i][2]=="Event"){
      e_date.style.backgroundColor = "#004444"
      e_date.children[1].innerHTML=upcoming_list[i][0][1]
    }
    else if(upcoming_list[i][2]=="Trip"){
      e_date.style.backgroundColor = "#440044"
      e_date.children[1].innerHTML=upcoming_list[i][0][1] + "-" + upcoming_list[i][0][4]
    }
    e_date.children[0].innerHTML=month_to_text(upcoming_list[i][0][0]-1)[1]
    e_text.innerHTML=upcoming_list[i][1]
  }
}

function populateCalendar(){
  first_of_month = new Date()
  first_of_month.setDate(first_of_month.getDate()-(first_of_month.getDate()-1))
  console.log(first_of_month.getMonth())
  calendar = document.getElementsByClassName("month_cal")
  //console.log(calendar)
  let set_month= first_of_month 
  set_month.setMonth(set_month.getMonth()-1)
  for (var i=0;i<calendar.length;i++){
    set_month.setMonth(set_month.getMonth()+1)
    console.log(set_month.getMonth())

    calendar[i].children[0].innerHTML=month_to_text(set_month.getMonth())[0]
    //console.log(month_to_text(set_month.getMonth())[0])
    month_short = set_month.getMonth()+1
    //left off having start day of week and number of days in month
    //need to iterate through rows of tables
    cal_table = calendar[i].children[1].children[0]
    day_count=1-first_of_month.getDay()
    //console.log(day_count)
    //console.log(set_month)
    days_in_month = daysInMonth(set_month.getMonth()+1,set_month.getFullYear())
    //console.log(days_in_month)
    today_cal = new Date()
    for (var j=1;j<cal_table.children.length;j++){ //each row in table
      for (var k=0;k<cal_table.children[j].children.length;k++){ //each date/cell
        cal_table.children[j].children[k].style.backgroundColor="#000000" 
        if(day_count>0 && day_count<=days_in_month){
          cal_table.children[j].children[k].innerHTML=day_count
          if(today_cal.getMonth()==(month_short-1) && today_cal.getDate()==day_count){
            cal_table.children[j].children[k].style.color="red"
            console.log("yep 13th" +day_count)

          }
          for (var l=0;l<important_dates.length;l++){
            if(important_dates[l][0][0]==month_short && important_dates[l][0][1]==day_count){
              if(important_dates[l][2]=="Event"){
                cal_table.children[j].children[k].style.backgroundColor="#004444"
                console.log(today_cal.getMonth()==month_short-1)
                console.log(today_cal.getMonth()+"-"+month_short)
                console.log(today_cal.getDay()+"sdd")
              }
            }
          }
          for (var l=0;l<birthdays.length;l++){
            if(birthdays[l][0][0]==month_short && birthdays[l][0][1]==day_count){
              if(birthdays[l][2]=="Bday"){
                cal_table.children[j].children[k].style.backgroundColor="#444400"
              }
            }
          }
          for (var l=0;l<trips.length;l++){
            if(trips[l][0][0]==month_short && (trips[l][0][1]<=day_count&&trips[l][0][4]>=day_count)){
              if(trips[l][2]=="Trip"){
                cal_table.children[j].children[k].style.backgroundColor="#440044"
              }
            }
          }

        }else{
          cal_table.children[j].children[k].innerHTML=""
        }
        day_count++

      }
    }


  }
}

function month_to_text(month_text){
  if(month_text==0){return ["January","Jan"]}
  else if(month_text==1){return ["February","Feb"]}
  else if(month_text==2){return ["March","Mar"]}
  else if(month_text==3){return ["April","Apr"]}
  else if(month_text==4){return ["May","May"]}
  else if(month_text==5){return ["June","June"]}
  else if(month_text==6){return ["July","July"]}
  else if(month_text==7){return ["August","Aug"]}
  else if(month_text==8){return ["September","Sept"]}
  else if(month_text==9){return ["October","Oct"]}
  else if(month_text==10){return ["November","Nov"]}
  else if(month_text==11){return ["December","Dec"]}
}

function daysInMonth (month, year) {
    return new Date(year, month, 0).getDate();
}