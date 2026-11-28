# AgroVision AI – Database Report

## 1. Database Name
AgroVision AI Database

## 2. Database Software
SQLite – DB Browser for SQLite

## 3. Table Name
`analyses`

## 4. Table Structure
| Column | Data Type |
|---|---|
| id | INTEGER |
| image_filename | TEXT |
| crop | TEXT |
| disease | TEXT |
| confidence | REAL |
| created_at | TIMESTAMP |

## 5. Total Records
48 records

## 6. SQL Operations Performed
1. Display all records
2. Count total records
3. Crop-wise count
4. Disease-wise count
5. Average confidence
6. Highest confidence
7. Healthy plant records
8. Apple crop records
9. Latest five analyses
10. Disease-wise ranking

## 7. Conclusion
The AgroVision AI database stores plant image analysis results, including crop names, predicted diseases, confidence scores and analysis timestamps. SQLite is used to store and retrieve the analysis history.