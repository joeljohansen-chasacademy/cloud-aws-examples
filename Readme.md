# AWS S3 – Kom igång steg för steg

## 1. Skapa en bucket

1. Logga in på **AWS Management Console**
2. Sök efter **S3**
3. Klicka **Create bucket**
4. Ange:

   - **Bucket name** (unikt globalt namn)
   - **Region** (t.ex. `eu-north-1`)

5. Lämna “Block all public access” **på** (annars är din bucket tillgänglig för hela internet!)
6. Klicka **Create bucket**

## 2. Skapa en IAM-user

1. Gå till **IAM → Users → Add user**
2. Ge den ett namn, t.ex. `s3-uploader`
3. Välj **Access key – Programmatic access**
4. Klicka **Next**

## 3. Ge rättigheter (policy)

### Alternativ A – enklast (för test)

- Välj **Attach existing policies directly**
- Sök och välj **AmazonS3FullAccess**
- (Kom ihåg att ta bort den senare när ni gjort egna policies)

### Alternativ B – bättre (för riktig app)

- Skapa en **custom policy** med bara:

  - `s3:PutObject`
  - `s3:GetObject`
  - För just din bucket: `arn:aws:s3:::<ditt-bucket-namn>/*`

- Koppla policyn till användaren

## 4. Skapa access keys

1. När användaren är skapad → fliken **Security credentials**
2. Klicka **Create access key**
3. Välj **Application running outside AWS**
4. Ladda ner `.csv` eller kopiera:

   - **Access key ID**
   - **Secret access key**

## 5. Lägg in nycklarna i ditt projekt

Skapa en `.env` i ditt Node-projekt med:

```
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_REGION=eu-north-1
S3_BUCKET_NAME=...
```

## 6. Testa

1. Kör uppladdningsskriptet (`upload.js`)
2. Gå till S3 i AWS Console → din bucket → **Objects**
3. Verifiera att filen finns

## 7. Vidare läsning:

Meeeen, hur gör vi då om vi vill att användare av vår app ska kunna läsa från bucketen?
Om vi tänker oss att vi har användare med användar-id:n så kan vi spara just deras filer
under en specifik sökväg i vår bucket. Gärna med hjälp av Signed URLs (så vi läser direkt från bucketen).

- **Privat bucket** = endast tillgänglig via din backend eller via signed URLs
- **Publika objekt** = kan läsas av alla med länken
- **Signed URLs** = tillfälliga länkar till specifika filer (bäst för användaruppladdningar)

---

# AWS Lambda – Kom igång steg för steg

## 1. Öppna Lambda

1. Logga in i **AWS Management Console**
2. Sök efter **Lambda**
3. Klicka **Create function**

## 2. Skapa din första funktion

1. Välj **Author from scratch**
2. Ge funktionen ett namn, t.ex. `helloLambda`
3. Välj **Runtime** → t.ex. `Node.js 20.x`
4. Under **Permissions**, välj:

   - “Create a new role with basic Lambda permissions”
     (detta ger den rätt att skriva till CloudWatch Logs)

5. Klicka **Create function**

## 3. Testa funktionen i AWS Console

1. På funktionssidan → klicka **Test**
2. Skapa ett nytt testevent (kan heta “demoEvent”)
3. Klicka **Test** igen
4. Kolla under **Execution result** att funktionen körts och loggat till CloudWatch

## 4. (Valfritt) Lägg till triggers

1. Gå till fliken **Configuration → Triggers**
2. Klicka **Add trigger**
3. Välj t.ex.:

   - **API Gateway** → för att anropa funktionen via HTTP
   - **S3** → för att trigga när en fil laddas upp

4. Bekräfta och spara

## 5. (Valfritt) Kör funktionen externt

För att anropa den utanför AWS (t.ex. via Postman eller Node):

1. Lägg till **API Gateway trigger**
2. Kopiera **Invoke URL** som visas
3. Gör ett `GET` eller `POST`-anrop till den adressen

## 6. Behörigheter och säkerhet

- Lambda-funktionen får **en IAM-roll** automatiskt – det är dess “identitet”.
- Vill du att den ska nå t.ex. S3:

  1. Gå till **IAM → Roles → [funktionen-namn-role]**
  2. Lägg till policy, t.ex. `AmazonS3ReadOnlyAccess` eller en egen minimal policy.

- På så sätt får funktionen bara exakt de rättigheter den behöver (least privilege).
