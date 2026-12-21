// 상황별 예문: 패턴 | 상황(daily/travel/biz) | 영어 / 한국어 | 영어 / 한국어 | 영어 / 한국어
// 여기에 없는 상황은 청크의 기본 예문(chunksN.js)이 그대로 나와요.
window.SXRAW = `
I'm trying to ~ | travel | I'm trying to find my hotel. / 나 호텔을 찾으려고 하는 중이야. | I'm trying to book a ticket. / 나 표를 예약하려고 하는 중이야. | I'm trying to get to the airport. / 나 공항에 가려고 하는 중이야.
I'm trying to ~ | biz | I'm trying to finish the report. / 나 보고서를 끝내려고 하는 중이야. | I'm trying to reach the client. / 나 고객에게 연락하려고 하는 중이야. | I'm trying to understand the plan. / 나 그 계획을 이해하려고 하는 중이야.
I want to ~ | travel | I want to see the beach. / 나 해변을 보고 싶어. | I want to try local food. / 나 현지 음식을 먹어 보고 싶어. | I want to visit the museum. / 나 박물관에 가 보고 싶어.
I want to ~ | biz | I want to talk about the plan. / 나 그 계획에 대해 얘기하고 싶어. | I want to join the meeting. / 나 회의에 참석하고 싶어. | I want to learn more about this job. / 나 이 일에 대해 더 배우고 싶어.
I need to ~ | travel | I need to check in by 3. / 나 3시까지 체크인해야 해. | I need to change my seat. / 나 자리를 바꿔야 해. | I need to buy a ticket. / 나 표를 사야 해.
I need to ~ | biz | I need to reschedule the meeting. / 나 회의 일정을 다시 잡아야 해. | I need to send an email. / 나 이메일을 보내야 해. | I need to finish this today. / 나 이거 오늘 끝내야 해.
I have to ~ | travel | I have to catch a train. / 나 기차를 타야 해. | I have to go to the airport. / 나 공항에 가야 해. | I have to check out at noon. / 나 정오에 체크아웃해야 해.
I have to ~ | biz | I have to work late. / 나 늦게까지 일해야 해. | I have to call the client. / 나 고객에게 전화해야 해. | I have to join a meeting. / 나 회의에 들어가야 해.
I'm going to ~ | travel | I'm going to visit Paris. / 나 파리에 갈 거야. | I'm going to take a tour. / 나 투어를 할 거야. | I'm going to rent a car. / 나 차를 빌릴 거야.
I'm going to ~ | biz | I'm going to send the file. / 나 파일을 보낼 거야. | I'm going to start the meeting. / 나 회의를 시작할 거야. | I'm going to call you later. / 나 나중에 전화할 거야.
I like to ~ | travel | I like to walk around the city. / 나는 도시를 걸어 다니는 걸 좋아해. | I like to try new food. / 나는 새로운 음식을 먹어 보는 걸 좋아해. | I like to take photos. / 나는 사진 찍는 걸 좋아해.
I like to ~ | biz | I like to plan ahead. / 나는 미리 계획하는 걸 좋아해. | I like to work with a team. / 나는 팀으로 일하는 걸 좋아해. | I like to finish early. / 나는 일찍 끝내는 걸 좋아해.
I love ~ing | travel | I love exploring new cities. / 나는 새로운 도시를 둘러보는 걸 정말 좋아해. | I love taking photos here. / 나는 여기서 사진 찍는 걸 정말 좋아해. | I love trying street food. / 나는 길거리 음식 먹어 보는 걸 정말 좋아해.
I love ~ing | biz | I love working with this team. / 나는 이 팀이랑 일하는 걸 정말 좋아해. | I love solving problems. / 나는 문제 푸는 걸 정말 좋아해. | I love learning new things at work. / 나는 일하면서 새로운 걸 배우는 걸 정말 좋아해.
I hate ~ing | travel | I hate waiting in line. / 나는 줄 서서 기다리는 게 너무 싫어. | I hate packing. / 나는 짐 싸는 게 너무 싫어. | I hate flying at night. / 나는 밤 비행이 너무 싫어.
I hate ~ing | biz | I hate being late for meetings. / 나는 회의에 늦는 게 너무 싫어. | I hate writing long emails. / 나는 긴 이메일 쓰는 게 너무 싫어. | I hate making mistakes. / 나는 실수하는 게 너무 싫어.
I didn't ~ | travel | I didn't sleep on the plane. / 나 비행기에서 못 잤어. | I didn't bring my passport. / 나 여권을 안 가져왔어. | I didn't see the sign. / 나 표지판을 못 봤어.
I didn't ~ | biz | I didn't get your email. / 나 네 이메일을 못 받았어. | I didn't finish the report. / 나 보고서를 못 끝냈어. | I didn't hear about the meeting. / 나 회의에 대해 못 들었어.
I'm on my way to ~ | travel | I'm on my way to the airport. / 나 공항에 가는 중이야. | I'm on my way to the hotel. / 나 호텔에 가는 중이야. | I'm on my way to the station. / 나 역에 가는 중이야.
I'm on my way to ~ | biz | I'm on my way to the office. / 나 사무실에 가는 중이야. | I'm on my way to the meeting. / 나 회의에 가는 중이야. | I'm on my way to see a client. / 나 고객을 만나러 가는 중이야.
I just ~ | travel | I just landed. / 나 방금 착륙했어. | I just checked in. / 나 방금 체크인했어. | I just got off the train. / 나 방금 기차에서 내렸어.
I just ~ | biz | I just sent the email. / 나 방금 이메일을 보냈어. | I just finished the meeting. / 나 방금 회의를 끝냈어. | I just talked to the manager. / 나 방금 매니저랑 얘기했어.
I can ~ | travel | I can speak a little English. / 나 영어를 조금 할 수 있어. | I can walk there. / 나 거기까지 걸어갈 수 있어. | I can pay by card. / 나 카드로 낼 수 있어.
I can ~ | biz | I can send it today. / 나 그거 오늘 보낼 수 있어. | I can join at 3. / 나 3시에 참석할 수 있어. | I can help with the report. / 나 보고서 도울 수 있어.
I can't ~ | travel | I can't find my bag. / 나 가방을 못 찾겠어. | I can't read the map. / 나 지도를 못 읽겠어. | I can't open the door. / 나 문을 못 열겠어.
I can't ~ | biz | I can't open the file. / 나 파일을 못 열겠어. | I can't join the meeting. / 나 회의에 못 들어가겠어. | I can't finish it today. / 나 그거 오늘 못 끝내겠어.
I should ~ | travel | I should leave early. / 나 일찍 출발해야겠어. | I should check the time. / 나 시간을 확인해야겠어. | I should book a hotel. / 나 호텔을 예약해야겠어.
I should ~ | biz | I should call him back. / 나 그에게 다시 전화해야겠어. | I should check my email. / 나 이메일을 확인해야겠어. | I should ask my boss. / 나 상사에게 물어봐야겠어.
I don't have to ~ | travel | I don't have to check out today. / 나 오늘 체크아웃 안 해도 돼. | I don't have to pay. / 나 돈 안 내도 돼. | I don't have to wear a mask. / 나 마스크 안 써도 돼.
I don't have to ~ | biz | I don't have to work tomorrow. / 나 내일 일 안 해도 돼. | I don't have to go to the meeting. / 나 회의에 안 가도 돼. | I don't have to send it today. / 나 그거 오늘 안 보내도 돼.
I have a ~ | travel | I have a reservation. / 나 예약했어요. | I have a question about the tour. / 나 투어에 대해 질문이 있어요. | I have a flight at 9. / 나 9시에 비행기가 있어요.
I have a ~ | biz | I have a meeting at 3. / 나 3시에 회의가 있어요. | I have a question about the report. / 나 보고서에 대해 질문이 있어요. | I have a call with a client. / 나 고객이랑 통화가 있어요.
It's time to ~ | travel | It's time to check out. / 체크아웃할 시간이야. | It's time to board. / 탑승할 시간이야. | It's time to go to the airport. / 공항에 갈 시간이야.
It's time to ~ | biz | It's time to start the meeting. / 회의를 시작할 시간이야. | It's time to send the report. / 보고서를 보낼 시간이야. | It's time to go home. / 퇴근할 시간이야.
It's too ~ | travel | It's too far to walk. / 걸어가기엔 너무 멀어. | It's too crowded here. / 여기 너무 붐벼. | It's too expensive for me. / 나한텐 너무 비싸.
It's too ~ | biz | It's too late to change it. / 그걸 바꾸기엔 너무 늦었어. | It's too early to decide. / 결정하기엔 너무 일러. | It's too hard to finish today. / 오늘 끝내기엔 너무 어려워.
I feel ~ | travel | I feel tired after the flight. / 비행 후라서 피곤해. | I feel safe here. / 여기는 안전하게 느껴져. | I feel lost in this city. / 이 도시에서 길을 잃은 기분이야.
I feel ~ | biz | I feel nervous before the meeting. / 회의 전에 긴장돼. | I feel good about the plan. / 그 계획에 대해 좋은 느낌이야. | I feel tired after work. / 일하고 나니 피곤해.
Let's ~ | travel | Let's take a taxi. / 택시 타자. | Let's visit the museum. / 박물관에 가 보자. | Let's meet at the station. / 역에서 만나자.
Let's ~ | biz | Let's start the meeting. / 회의를 시작하자. | Let's finish this today. / 이거 오늘 끝내자. | Let's talk after lunch. / 점심 먹고 얘기하자.
How about ~? | travel | How about the beach? / 해변은 어때? | How about taking a taxi? / 택시 타는 건 어때? | How about dinner at 7? / 7시에 저녁은 어때?
How about ~? | biz | How about Monday? / 월요일은 어때요? | How about a call at 3? / 3시에 통화는 어때요? | How about meeting tomorrow? / 내일 만나는 건 어때요?
Don't ~ | travel | Don't forget your passport. / 여권 잊지 마. | Don't miss the bus. / 버스 놓치지 마. | Don't lose your ticket. / 표 잃어버리지 마.
Don't ~ | biz | Don't forget the deadline. / 마감일 잊지 마세요. | Don't be late for the meeting. / 회의에 늦지 마세요. | Don't worry about the report. / 보고서 걱정하지 마세요.
Thanks for ~ | travel | Thanks for your help. / 도와줘서 고마워요. | Thanks for the ride. / 태워 줘서 고마워요. | Thanks for the tip. / 팁 알려 줘서 고마워요.
Thanks for ~ | biz | Thanks for your email. / 이메일 고마워요. | Thanks for your time. / 시간 내 줘서 고마워요. | Thanks for the update. / 소식 알려 줘서 고마워요.
Can you ~? | travel | Can you take a photo of us? / 우리 사진 좀 찍어 줄래요? | Can you show me the way? / 길 좀 알려 줄래요? | Can you call a taxi? / 택시 좀 불러 줄래요?
Can you ~? | biz | Can you send me the file? / 그 파일 보내 줄래요? | Can you join the meeting? / 회의에 참석할 수 있어요? | Can you call me back? / 다시 전화해 줄래요?
Can you help me ~? | travel | Can you help me find my hotel? / 호텔 찾는 것 좀 도와줄래요? | Can you help me with my bag? / 가방 드는 것 좀 도와줄래요? | Can you help me read this map? / 이 지도 읽는 것 좀 도와줄래요?
Can you help me ~? | biz | Can you help me with this report? / 이 보고서 좀 도와줄래요? | Can you help me fix this? / 이거 고치는 것 좀 도와줄래요? | Can you help me finish today? / 오늘 끝내는 것 좀 도와줄래요?
Please ~ | travel | Please show me the room. / 방을 보여 주세요. | Please stop here. / 여기서 세워 주세요. | Please wait for me. / 저를 기다려 주세요.
Please ~ | biz | Please send me the file. / 파일을 보내 주세요. | Please check the schedule. / 일정을 확인해 주세요. | Please call me back. / 다시 전화해 주세요.
How do I ~? | travel | How do I get to the station? / 역에 어떻게 가요? | How do I use this card? / 이 카드 어떻게 써요? | How do I get a taxi? / 택시는 어떻게 타요?
How do I ~? | biz | How do I log in? / 로그인은 어떻게 해요? | How do I send this file? / 이 파일은 어떻게 보내요? | How do I book a room? / 회의실은 어떻게 예약해요?
How are you ~? | travel | How are you enjoying the trip? / 여행은 즐겁게 보내고 있어요? | How are you getting there? / 거기 어떻게 가세요? | How are you feeling after the flight? / 비행 후엔 몸이 어때요?
How are you ~? | biz | How are you doing with the project? / 프로젝트는 어떻게 되고 있어요? | How are you today? / 오늘 어떠세요? | How are you getting on with the new job? / 새 일은 어떻게 적응하고 있어요?
Where is ~? | daily | Where is my phone? / 내 폰 어디 있지? | Where is the remote? / 리모컨 어디 있지? | Where is the bathroom? / 화장실이 어디예요?
Where is ~? | biz | Where is the meeting room? / 회의실이 어디예요? | Where is the printer? / 프린터가 어디예요? | Where is Mr. Lee's desk? / 이 선생님 자리가 어디예요?
How much is ~? | daily | How much is this shirt? / 이 셔츠 얼마예요? | How much is the coffee? / 커피 얼마예요? | How much is the monthly fee? / 월 요금이 얼마예요?
How much is ~? | biz | How much is the total? / 총액이 얼마예요? | How much is the monthly plan? / 월 요금제는 얼마예요? | How much is this service? / 이 서비스는 얼마예요?
I'd like to ~ | daily | I'd like to try this on. / 이거 입어 보고 싶어요. | I'd like to book a haircut. / 머리 자르는 걸 예약하고 싶어요. | I'd like to pay now. / 지금 계산하고 싶어요.
I'd like to ~ | biz | I'd like to make an appointment. / 약속을 잡고 싶어요. | I'd like to speak to the manager. / 매니저님과 얘기하고 싶어요. | I'd like to ask a question. / 질문을 하고 싶어요.
I'd like ~ | daily | I'd like a coffee, please. / 커피 한 잔 주세요. | I'd like some water. / 물 좀 주세요. | I'd like a bag. / 봉투 하나 주세요.
I'd like ~ | biz | I'd like a copy of the report. / 보고서 사본을 받고 싶어요. | I'd like an update. / 진행 상황을 알고 싶어요. | I'd like some time to think. / 생각할 시간을 갖고 싶어요.
Can I ~? | daily | Can I sit here? / 여기 앉아도 돼요? | Can I try this? / 이거 해 봐도 돼요? | Can I use your phone? / 전화기 좀 써도 돼요?
Can I ~? | biz | Can I ask a question? / 질문해도 될까요? | Can I send it tomorrow? / 내일 보내도 될까요? | Can I join the call? / 통화에 참석해도 될까요?
Do you have ~? | daily | Do you have a pen? / 펜 있어요? | Do you have a charger? / 충전기 있어요? | Do you have a minute? / 잠깐 시간 있어요?
Do you have ~? | biz | Do you have time for a quick call? / 짧게 통화할 시간 있어요? | Do you have the file? / 그 파일 있어요? | Do you have any questions? / 질문 있어요?
How long does it take ~? | daily | How long does it take to cook? / 요리하는 데 얼마나 걸려요? | How long does it take to walk? / 걸어가는 데 얼마나 걸려요? | How long does it take to wash? / 씻는 데 얼마나 걸려요?
How long does it take ~? | biz | How long does it take to finish? / 끝내는 데 얼마나 걸려요? | How long does it take to reply? / 답장하는 데 얼마나 걸려요? | How long does it take to ship? / 배송하는 데 얼마나 걸려요?
I'm looking for ~ | daily | I'm looking for my keys. / 열쇠를 찾고 있어요. | I'm looking for a gift. / 선물을 찾고 있어요. | I'm looking for a good cafe. / 괜찮은 카페를 찾고 있어요.
I'm looking for ~ | biz | I'm looking for the manager. / 매니저님을 찾고 있어요. | I'm looking for a new job. / 새 직장을 찾고 있어요. | I'm looking for the file. / 그 파일을 찾고 있어요.
I'm here for ~ | daily | I'm here for the party. / 파티 때문에 왔어요. | I'm here for lunch. / 점심 먹으러 왔어요. | I'm here for a friend. / 친구 때문에 왔어요.
I'm here for ~ | biz | I'm here for the meeting. / 회의 때문에 왔어요. | I'm here for an interview. / 면접 때문에 왔어요. | I'm here for a job. / 일자리 때문에 왔어요.
I need a ~ | daily | I need a break. / 나 쉬는 시간이 필요해. | I need a haircut. / 나 머리 잘라야 해. | I need a good sleep. / 나 푹 자야 해.
I need a ~ | biz | I need a new laptop. / 나 새 노트북이 필요해요. | I need a day off. / 나 하루 쉬어야 해요. | I need a better plan. / 나 더 좋은 계획이 필요해요.
Can I get ~? | daily | Can I get a coffee? / 커피 한 잔 받을 수 있을까요? | Can I get a bag? / 봉투 하나 받을 수 있을까요? | Can I get a receipt? / 영수증 받을 수 있을까요?
Can I get ~? | biz | Can I get your email? / 이메일 주소를 받을 수 있을까요? | Can I get a copy of the file? / 파일 사본을 받을 수 있을까요? | Can I get an update? / 진행 상황을 받을 수 있을까요?
Can I have ~? | daily | Can I have a glass of water? / 물 한 잔 주실래요? | Can I have the menu? / 메뉴판 주실래요? | Can I have a napkin? / 냅킨 주실래요?
Can I have ~? | biz | Can I have your number? / 번호를 알 수 있을까요? | Can I have a minute? / 잠깐 시간 내 주실래요? | Can I have the file? / 그 파일 주실래요?
Is there ~? | daily | Is there any milk? / 우유 있어요? | Is there a bathroom? / 화장실 있어요? | Is there a problem? / 무슨 문제 있어요?
Is there ~? | biz | Is there a meeting today? / 오늘 회의 있어요? | Is there a problem with the file? / 파일에 문제 있어요? | Is there a deadline? / 마감일이 있어요?
Excuse me, ~ | daily | Excuse me, is this seat free? / 저기요, 이 자리 비었어요? | Excuse me, can I pass? / 저기요, 지나가도 될까요? | Excuse me, do you have the time? / 저기요, 몇 시예요?
Excuse me, ~ | biz | Excuse me, do you have a minute? / 저기요, 잠깐 시간 있으세요? | Excuse me, where is Mr. Lee's desk? / 저기요, 이 선생님 자리가 어디예요? | Excuse me, can I ask a question? / 저기요, 질문해도 될까요?
Please check ~ | daily | Please check the door. / 문 좀 확인해 주세요. | Please check your bag. / 가방을 확인해 주세요. | Please check the time. / 시간을 확인해 주세요.
Please check ~ | travel | Please check the map. / 지도를 확인해 주세요. | Please check your ticket. / 표를 확인해 주세요. | Please check the gate number. / 게이트 번호를 확인해 주세요.
Please call ~ | daily | Please call me tonight. / 오늘 밤에 전화해 주세요. | Please call my mom. / 우리 엄마에게 전화해 주세요. | Please call me back. / 저한테 다시 전화해 주세요.
Please call ~ | travel | Please call a taxi. / 택시를 불러 주세요. | Please call the hotel. / 호텔에 전화해 주세요. | Please call the police. / 경찰에 전화해 주세요.
Please wait ~ | daily | Please wait here. / 여기서 기다려 주세요. | Please wait a moment. / 잠깐만 기다려 주세요. | Please wait for me. / 저를 기다려 주세요.
Please wait ~ | travel | Please wait in line. / 줄 서서 기다려 주세요. | Please wait at the gate. / 게이트에서 기다려 주세요. | Please wait for the bus. / 버스를 기다려 주세요.
I'll do ~ | daily | I'll do the dishes. / 내가 설거지할게. | I'll do it now. / 내가 지금 할게. | I'll do my best. / 최선을 다할게.
I'll do ~ | travel | I'll do the booking. / 내가 예약할게. | I'll do the check-in. / 내가 체크인할게. | I'll do the shopping. / 내가 쇼핑할게.
I'll take care of ~ | daily | I'll take care of dinner. / 저녁은 내가 챙길게. | I'll take care of the dog. / 강아지는 내가 돌볼게. | I'll take care of the dishes. / 설거지는 내가 할게.
I'll take care of ~ | travel | I'll take care of the tickets. / 표는 내가 챙길게. | I'll take care of the hotel. / 호텔은 내가 챙길게. | I'll take care of the taxi. / 택시는 내가 챙길게.
Thank you for ~ | daily | Thank you for dinner. / 저녁 고마워요. | Thank you for your help. / 도와줘서 고마워요. | Thank you for the gift. / 선물 고마워요.
Thank you for ~ | travel | Thank you for the ride. / 태워 줘서 고마워요. | Thank you for the directions. / 길 알려 줘서 고마워요. | Thank you for the great tour. / 멋진 투어 고마워요.
I'll be ~ | daily | I'll be home at 7. / 나 7시에 집에 있을 거야. | I'll be back soon. / 나 곧 돌아올 거야. | I'll be late tonight. / 나 오늘 밤 늦을 거야.
I'll be ~ | travel | I'll be at the airport at 6. / 나 6시에 공항에 있을 거야. | I'll be at the hotel. / 나 호텔에 있을 거야. | I'll be back by noon. / 나 정오까지 돌아올 거야.
Sounds good ~ | daily | Sounds good to me. / 나는 좋아. | Sounds good, let's go. / 좋아, 가자. | Sounds good, see you then. / 좋아, 그때 봐.
Sounds good ~ | travel | Sounds good, let's take the train. / 좋아, 기차 타자. | Sounds good, I'll book it. / 좋아, 내가 예약할게. | Sounds good, see you at the station. / 좋아, 역에서 봐.
No problem ~ | travel | No problem, I'll wait. / 괜찮아요, 기다릴게요. | No problem at all. / 전혀 문제없어요. | No problem, take your time. / 괜찮아요, 천천히 하세요.
No problem ~ | biz | No problem, I'll send it today. / 문제없어요, 오늘 보낼게요. | No problem, I can help. / 문제없어요, 도와드릴게요. | No problem at all. / 전혀 문제없어요.
Me too ~ | travel | Me too, I love this city. / 나도, 이 도시 정말 좋아. | Me too, I'm tired from the flight. / 나도, 비행 때문에 피곤해. | Me too, I'm looking forward to it. / 나도, 기대돼.
Me too ~ | biz | Me too, I have a meeting at 3. / 나도, 3시에 회의가 있어. | Me too, I'm busy this week. / 나도, 이번 주 바빠. | Me too, I agree with the plan. / 나도, 그 계획에 동의해.
I know ~ | travel | I know a good place near here. / 이 근처에 좋은 곳 알아. | I know the way to the station. / 역 가는 길 알아. | I know it's far. / 멀다는 거 알아.
I know ~ | biz | I know the deadline is tomorrow. / 마감이 내일인 거 알아요. | I know it's busy. / 바쁜 거 알아요. | I know what you mean. / 무슨 말인지 알아요.
I don't know ~ | travel | I don't know the way. / 나 길을 몰라. | I don't know this city. / 나 이 도시를 몰라. | I don't know where to go. / 나 어디로 가야 할지 몰라.
I don't know ~ | biz | I don't know the answer. / 나 정답을 몰라요. | I don't know who to ask. / 나 누구에게 물어야 할지 몰라요. | I don't know when it starts. / 나 언제 시작하는지 몰라요.
Maybe ~ | travel | Maybe we can take a taxi. / 아마 택시를 탈 수 있을 거야. | Maybe it's closed today. / 아마 오늘 닫았을 거야. | Maybe we should leave early. / 아마 일찍 출발해야 할 거야.
Maybe ~ | biz | Maybe we can meet tomorrow. / 아마 내일 만날 수 있을 거예요. | Maybe he's in a meeting. / 아마 회의 중일 거예요. | Maybe we should ask the manager. / 아마 매니저님께 물어봐야 할 거예요.
No way ~ | travel | No way! This view is amazing. / 말도 안 돼! 이 경치 대박이야. | No way, we missed the bus. / 말도 안 돼, 버스 놓쳤어. | No way, it's that cheap? / 말도 안 돼, 그렇게 싸?
No way ~ | biz | No way! You got the job? / 말도 안 돼! 취직했어? | No way, it's due today? / 말도 안 돼, 오늘이 마감이야? | No way, we won the deal. / 말도 안 돼, 우리가 계약 따냈어.
Exactly ~ | travel | Exactly! That's the place. / 바로 그거야! 거기야. | Exactly, we should take the train. / 바로 그거야, 기차 타야 해. | Exactly, that's the right way. / 바로 그거야, 그 길이 맞아.
Exactly ~ | biz | Exactly! That's the point. / 바로 그거예요! 그게 핵심이에요. | Exactly, we need more time. / 바로 그거예요, 시간이 더 필요해요. | Exactly, that's what I think. / 바로 그거예요, 제 생각도 그래요.
Not really ~ | travel | Not really, I'm not tired. / 딱히, 안 피곤해요. | Not really, I've never been there. / 딱히, 거기 가 본 적 없어요. | Not really, it's not far. / 별로, 멀지 않아요.
Not really ~ | biz | Not really, I'm not busy. / 딱히, 안 바빠요. | Not really, it's not urgent. / 딱히, 급하지 않아요. | Not really, I don't need help. / 딱히, 도움은 필요 없어요.
Good point ~ | travel | Good point, we should leave early. / 좋은 지적이야, 일찍 출발해야겠다. | Good point, it might rain. / 좋은 지적이야, 비가 올 수도 있어. | Good point, let's check the map. / 좋은 지적이야, 지도를 확인해 보자.
Good point ~ | biz | Good point, thank you. / 좋은 지적이에요, 감사해요. | Good point, I'll check the numbers. / 좋은 지적이에요, 숫자를 확인할게요. | Good point, let's talk about it. / 좋은 지적이에요, 그것에 대해 얘기해요.
Got it ~ | travel | Got it, I'll take the bus. / 알겠어요, 버스 탈게요. | Got it, thank you. / 알겠어요, 감사해요. | Got it, turn left. / 알겠어요, 왼쪽으로 가요.
Got it ~ | biz | Got it, I'll send it today. / 알겠어요, 오늘 보낼게요. | Got it, thanks. / 알겠어요, 고마워요. | Got it, I'll check. / 알겠어요, 확인할게요.
Never mind ~ | travel | Never mind, I found it. / 신경 쓰지 마, 찾았어. | Never mind, I'll walk. / 신경 쓰지 마, 걸어갈게. | Never mind, it's okay. / 신경 쓰지 마, 괜찮아.
Never mind ~ | biz | Never mind, I fixed it. / 신경 쓰지 마세요, 고쳤어요. | Never mind, I'll do it. / 신경 쓰지 마세요, 제가 할게요. | Never mind, it's not important. / 신경 쓰지 마세요, 중요하지 않아요.
No worries ~ | travel | No worries, we have time. / 걱정 마세요, 시간 있어요. | No worries, I'll find it. / 걱정 마세요, 제가 찾을게요. | No worries, take your time. / 걱정 마세요, 천천히 하세요.
No worries ~ | biz | No worries, there's no rush. / 걱정 마세요, 서두를 필요 없어요. | No worries, I'll send it later. / 걱정 마세요, 나중에 보낼게요. | No worries, take your time. / 걱정 마세요, 천천히 하세요.
Sure thing ~ | travel | Sure thing, I'll take a photo. / 물론이죠, 사진 찍어 드릴게요. | Sure thing, follow me. / 물론이죠, 따라오세요. | Sure thing, no problem. / 물론이죠, 문제없어요.
Sure thing ~ | biz | Sure thing, I'll send it now. / 물론이죠, 지금 보낼게요. | Sure thing, let me check. / 물론이죠, 확인해 볼게요. | Sure thing, I can help. / 물론이죠, 도와드릴게요.
Definitely ~ | travel | Definitely! I want to come back. / 꼭이지! 다시 오고 싶어. | Definitely, it's worth a visit. / 꼭, 가 볼 만해. | Definitely, let's go there. / 꼭, 거기 가 보자.
Definitely ~ | biz | Definitely! I'll be there. / 꼭이죠! 거기 갈게요. | Definitely, I'll send it today. / 꼭, 오늘 보낼게요. | Definitely, let's work together. / 꼭, 같이 일해요.
By the way, ~ | travel | By the way, where is the station? / 그런데, 역이 어디예요? | By the way, what time is check-out? / 그런데, 체크아웃은 몇 시예요? | By the way, do you have a map? / 그런데, 지도 있어요?
By the way, ~ | biz | By the way, did you get my email? / 그런데, 제 이메일 받았어요? | By the way, the meeting is at 3. / 그런데, 회의는 3시예요. | By the way, I'll be out tomorrow. / 그런데, 저 내일 자리에 없어요.
Let me see ~ | travel | Let me see the map. / 지도를 좀 볼게요. | Let me see, it's near the station. / 어디 보자, 역 근처예요. | Let me see your ticket. / 표를 좀 볼게요.
Let me see ~ | biz | Let me see the report. / 보고서를 좀 볼게요. | Let me see, I'm free at 3. / 어디 보자, 3시에 시간이 돼요. | Let me see my schedule. / 제 일정을 좀 볼게요.
Hang on ~ | travel | Hang on, I'll check the map. / 잠깐만, 지도를 확인해 볼게. | Hang on, wait for me. / 잠깐만, 기다려 줘. | Hang on, I lost my ticket. / 잠깐만, 표를 잃어버렸어.
Hang on ~ | biz | Hang on, I'll check the file. / 잠깐만요, 파일을 확인해 볼게요. | Hang on, let me ask my boss. / 잠깐만요, 상사에게 물어볼게요. | Hang on, I'm on another call. / 잠깐만요, 다른 전화 중이에요.
`;
