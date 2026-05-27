
Campus Recruitment Training — Phase 2 | Post-Assessment | Theoretical Answers
==============================================================================
 
Q1 — Predict the Output
-----------------------
1. "Constructor called" — Spring builds the object first, so the constructor runs.
2. "Init called"        — Once the bean is ready, @PostConstruct fires exactly once.
 
 
Q4 — Missing Annotation on transfer()
--------------------------------------
Add @Transactional. Without it, if the second save() crashes, the first one already committed — money leaves one account and vanishes into thin air.
 
 
Q6a — What the JWT Filter Does
--------------------------------
It pulls the JWT from the Authorization header, extracts the username from it, and tells Spring Security "this user is legit" so the request goes through.
 
 
Q8 — N+1 Query Problem
-----------------------
You fetch 10 orders in 1 query, then Hibernate quietly fires 10 more queries to load each order's items — 11 queries total instead of 1. Root cause: lazy loading inside a loop. Fix: JOIN FETCH in your @Query.
 
 
Q11 — Why 11 Queries for 10 Orders
------------------------------------
Classic N+1. The line o.getItems().size() triggers a separate SELECT for every single order. Fix: use @Query("SELECT o FROM Order o JOIN FETCH o.items") in the repo.
 
 
Q13 — What is a Circuit Breaker
---------------------------------
It watches calls to an external service and if too many fail, it stops trying and returns a fallback immediately — saving your app from waiting on something that's clearly down. States go: CLOSED → OPEN → HALF-OPEN → CLOSED.
 
 
Q14 — What is an API Gateway
------------------------------
A single front door for all your microservices. Benefits: (1) the frontend only needs one URL, and (2) auth, logging, and rate limiting live in one place instead of every service.
 
 
Q15 — What is Service Discovery
---------------------------------
Instead of hardcoding IPs (which change every redeploy), services register themselves with Eureka by name, and others look them up dynamically. Tool used in class: Netflix Eureka. @LoadBalanced RestTemplate handles the resolution automatically.
 
 
Q16 — Splitting the Monolith
------------------------------
Benefits: independent deploys, each team picks their own stack, one service crashing doesn't take down the rest.
Challenges: distributed systems are messy (network failures, retries), and cross-service data consistency needs Saga patterns instead of simple DB transactions.
How Eureka + Gateway work together: each service registers with Eureka → Gateway resolves their names via Eureka → React hits one Gateway URL and never knows (or cares) where each service actually lives.
 
 
Q18 — @Mock vs @MockBean
--------------------------
@Mock is pure Mockito — fast, no Spring context, great for unit tests.
@MockBean is for when you need Spring running — it swaps the real bean in the context with a mock. Use @Mock for isolated class tests, @MockBean when you need @SpringBootTest or @WebMvcTest.
 