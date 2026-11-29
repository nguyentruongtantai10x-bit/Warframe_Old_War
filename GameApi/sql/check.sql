USE game_asm1_demo;

SELECT Id, Username, CreatedAt
FROM Accounts
ORDER BY Id;

SELECT Id, Name, Class, Level, Hp, AccountId
FROM Characters
ORDER BY Id;

SELECT COUNT(*) AS Accounts FROM Accounts;
SELECT COUNT(*) AS Characters FROM Characters;
