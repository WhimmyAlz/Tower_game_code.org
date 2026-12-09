

var p5Inst = new p5(null, 'sketch');

window.preload = function () {
  initMobileControls(p5Inst);

  p5Inst._predefinedSpriteAnimations = {};
  p5Inst._pauseSpriteAnimationsByDefault = false;
  var animationListJSON = {"orderedKeys":["2bed3d5e-0f6c-4fd3-8b50-e90552755366","69d6694b-1261-461a-980f-82eac64fdce3","2015f750-2d4a-413d-af92-ab7cdd25a0fb","ea7551e9-6a25-49d9-9cbb-40b4b8e654c5","37fe043d-1380-4304-aca7-414847f3e354","dbe0f2f0-2d40-4d64-9e9f-2d861291e104","066c2aa1-f4f7-4c84-9015-c9f69ac78f70","11829a23-9b19-4c3c-8d5e-ffd8d912a0c7","aae663cd-6c84-4e84-b9d9-1800253f61dd","50f62a65-17a6-4593-9090-ebb3bfbc1fc4","1a70f169-da26-467c-8508-81b11d90c247","35ee2dff-ea11-4262-a1b9-8080f8dff9fe","ef986d39-8c02-4254-8d34-b680f2b896eb","03368dbd-bd41-4b2f-84e4-c57b04765dcc","71587cad-a8a6-48fb-992e-c7732dc0ad14","694a61c6-7014-4489-9b1d-d427eb83d92a","81e8d26c-18a8-498e-b496-313892faaef3","a3649ce6-7661-432e-ba6b-bd2c45a3cdc1","d167f7c9-17f3-41f0-920f-932a3f50889f","87ad0a97-8429-44f9-83ca-2140f7d0e665","b9e888fb-ee28-4044-b19f-2fc8656bc117","d940c31e-aa95-49cc-bab1-ed75d171dc69","a39902ae-730e-4966-8e78-07b0d55708df","28e53831-ae79-4075-a410-6afd2faf1a1f","d1c7aa02-79ec-4b0e-8ad4-4835d160d0a3","48b31173-7858-4141-9fbb-8861e6bc7cab","9ab22953-b522-4411-b5fa-5438b7d2cda6","01bfd144-3537-4af4-ace1-a626378e78f1","92859af5-e013-49b0-b7e8-f3a208ca8359","14686653-b669-4e5e-b354-6be5eb21af01","ae931837-1011-4a6b-b68d-8aed781e18c8","c685cfb1-5a1b-4284-9ff7-a7b94e61e329","ac7e9a91-9c27-4c2c-86bf-ce59098bbd6e","55158382-5eff-4ff9-b9f1-54370e465e21","8df1e1ad-f4a9-4e69-97a4-3c8810b01585","11ba5d02-a37d-45de-9667-2aaeaf2e808c","bfd0407f-5200-4bd2-b0ad-76e34d127f7f","132c0d04-3da1-488b-bdc9-39988cf1dc36","f55d4829-fade-4ef0-b446-6c43a9e00c5b","fe9e4e7e-16d4-42e8-8d6f-899e2e223a6e","c86b3b30-9a54-4759-a587-c6bf9b622ab8","45c9e732-56f2-4e72-bee3-bb96c440bea8","826b2bbf-c0ac-4ab7-9261-5b0eb953bc25","3d831c75-803c-4519-bf80-c1a85d32818e","8e1e8fcb-c3ed-40b8-8d15-489a2801e0f8","2dcb8bd1-6e99-4516-b3e6-4feb5edbc27c","2851b354-b34f-4388-b081-06366f6459ef","dca6c228-46b0-4c03-a328-8368a1ca5bd9","27026b3f-1f1c-47d1-91ee-9c7245015741","02279051-b940-4599-b3be-f3ae5750b93e","6d4c57f2-d162-4074-82ca-1c37d34c3108","fa9ace68-9891-4e2c-b96f-3549f647ce3f","8cd48bd6-4448-4434-90f6-26e51586254b","ac13d0d4-4ce1-4f6d-b36b-95cbe80aa93f","c1b14460-6611-40f5-8e18-5742a3e98bda","573a20ef-50be-4aa2-ae11-213ee875a40a","9e9aad47-243c-4851-b4a7-0fcb29d24ecb","934e35ba-6241-4dd7-b9a3-321b3285ca5b","166db097-4c12-43f6-a2ea-fce15abe28d8","f5f6afbf-097a-4298-abee-4217d3804c06","d9ca898d-609b-4366-b30a-05fa762df108","b418a30d-a7e0-472e-ad64-f71a1ec1fe0d","3e4ceabf-781d-41f2-98dc-0397cbe4231e","7040be17-b580-4219-8c39-12e4407c4c5d","d68fbd9a-15f1-4093-a31b-f267ded4662f","c7c6aa05-d582-45c2-a4b8-d17dcdd551db","5824d687-f8c8-419b-acde-49ef42d3d0f1","a085091c-f0c8-43a7-88fa-257173e891f0","e3f0332c-1606-480c-8e79-52fdcd4c3e6f","ae483b9b-51b1-4222-831c-f494c94b50c9","21a2f9f8-7958-4759-a995-ac1f59238f10","5edbb4bb-493c-41d7-be23-d6c320416f2c","70549242-0c4d-486a-bd96-c3ac636731fe","93298b83-7f78-41b9-8f94-ea1306f6a3c6","aeb2894a-02c8-493c-82c3-b407489a27bd","fa7f6320-52c6-437b-9ff7-6c4dff2e3cf8","41b2b92a-3cdb-437f-9cdf-94c9683a819e","94678c05-0132-4919-b2a8-ef3077037180","b7d6b77f-0797-46e1-a546-969401c58013"],"propsByKey":{"2bed3d5e-0f6c-4fd3-8b50-e90552755366":{"name":"tower_base","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"iBoaBlbwakvVn5thrYNu1ARQZ2TUKVnq","loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/2bed3d5e-0f6c-4fd3-8b50-e90552755366.png"},"69d6694b-1261-461a-980f-82eac64fdce3":{"name":"tower_floors","sourceUrl":null,"frameSize":{"x":350,"y":410},"frameCount":1,"looping":true,"frameDelay":12,"version":"5SZYXoNBlS1xa9YoU_ZbtwETXLpzcLlh","loadedFromSource":true,"saved":true,"sourceSize":{"x":350,"y":410},"rootRelativePath":"assets/69d6694b-1261-461a-980f-82eac64fdce3.png"},"2015f750-2d4a-413d-af92-ab7cdd25a0fb":{"name":"tower_wide_floor","sourceUrl":null,"frameSize":{"x":700,"y":800},"frameCount":1,"looping":true,"frameDelay":12,"version":"HJjojjXWO8jisYIaZzFwuYY1GHXM3KKh","loadedFromSource":true,"saved":true,"sourceSize":{"x":700,"y":800},"rootRelativePath":"assets/2015f750-2d4a-413d-af92-ab7cdd25a0fb.png"},"ea7551e9-6a25-49d9-9cbb-40b4b8e654c5":{"name":"lose","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":14,"looping":false,"frameDelay":2,"version":"VyhmLDWE38kLaX079hXkpaDouRD1dSmw","loadedFromSource":true,"saved":true,"sourceSize":{"x":1600,"y":1600},"rootRelativePath":"assets/ea7551e9-6a25-49d9-9cbb-40b4b8e654c5.png"},"37fe043d-1380-4304-aca7-414847f3e354":{"name":"tower_floors_2","sourceUrl":null,"frameSize":{"x":350,"y":410},"frameCount":1,"looping":true,"frameDelay":12,"version":"KRBMvPGzk0zID8OlVnSQfA4OautrOUKz","loadedFromSource":true,"saved":true,"sourceSize":{"x":350,"y":410},"rootRelativePath":"assets/37fe043d-1380-4304-aca7-414847f3e354.png"},"dbe0f2f0-2d40-4d64-9e9f-2d861291e104":{"name":"iwall1","sourceUrl":null,"frameSize":{"x":100,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"Xwno5NFYAF6wQBt7fpTjkUZ41YnOV7vq","loadedFromSource":true,"saved":true,"sourceSize":{"x":100,"y":400},"rootRelativePath":"assets/dbe0f2f0-2d40-4d64-9e9f-2d861291e104.png"},"066c2aa1-f4f7-4c84-9015-c9f69ac78f70":{"name":"iwall2","sourceUrl":null,"frameSize":{"x":400,"y":100},"frameCount":1,"looping":true,"frameDelay":12,"version":"f9N6Ea4vg5jZ9RwOfDLtlw.YLagagEsG","loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":100},"rootRelativePath":"assets/066c2aa1-f4f7-4c84-9015-c9f69ac78f70.png"},"11829a23-9b19-4c3c-8d5e-ffd8d912a0c7":{"name":"base","sourceUrl":null,"frameSize":{"x":60,"y":145},"frameCount":1,"looping":true,"frameDelay":12,"version":"q4mYruB3wcZ9Rmx.dDmT6j5ZvOu5M7zY","loadedFromSource":true,"saved":true,"sourceSize":{"x":60,"y":145},"rootRelativePath":"assets/11829a23-9b19-4c3c-8d5e-ffd8d912a0c7.png"},"aae663cd-6c84-4e84-b9d9-1800253f61dd":{"name":"reaper","sourceUrl":null,"frameSize":{"x":1600,"y":1600},"frameCount":1,"looping":true,"frameDelay":12,"version":"Io2xF.C9X1b2up.2v4JuDt4gqOCGSO_d","loadedFromSource":true,"saved":true,"sourceSize":{"x":1600,"y":1600},"rootRelativePath":"assets/aae663cd-6c84-4e84-b9d9-1800253f61dd.png"},"50f62a65-17a6-4593-9090-ebb3bfbc1fc4":{"name":"basestun","sourceUrl":null,"frameSize":{"x":60,"y":145},"frameCount":1,"looping":true,"frameDelay":12,"version":"3uEwclwdMdcf4kvRynl_UaZahFcIpC7M","loadedFromSource":true,"saved":true,"sourceSize":{"x":60,"y":145},"rootRelativePath":"assets/50f62a65-17a6-4593-9090-ebb3bfbc1fc4.png"},"1a70f169-da26-467c-8508-81b11d90c247":{"name":"basewalk","sourceUrl":null,"frameSize":{"x":60,"y":145},"frameCount":2,"looping":true,"frameDelay":3,"version":"M6dCChRxcCVnNN9Tn9XmsSiFiXFsxN1d","loadedFromSource":true,"saved":true,"sourceSize":{"x":120,"y":145},"rootRelativePath":"assets/1a70f169-da26-467c-8508-81b11d90c247.png"},"35ee2dff-ea11-4262-a1b9-8080f8dff9fe":{"name":"cloudwalk","sourceUrl":null,"frameSize":{"x":130,"y":300},"frameCount":2,"looping":true,"frameDelay":4,"version":"ShRX9C3UJeWVg_L89JMe57_S4vRdTreA","loadedFromSource":true,"saved":true,"sourceSize":{"x":260,"y":300},"rootRelativePath":"assets/35ee2dff-ea11-4262-a1b9-8080f8dff9fe.png"},"ef986d39-8c02-4254-8d34-b680f2b896eb":{"name":"socp","sourceUrl":null,"frameSize":{"x":80,"y":165},"frameCount":2,"looping":true,"frameDelay":4,"version":"broj2gp2EglcbLoHt1NjPdV8pXWagGDw","loadedFromSource":true,"saved":true,"sourceSize":{"x":160,"y":165},"rootRelativePath":"assets/ef986d39-8c02-4254-8d34-b680f2b896eb.png"},"03368dbd-bd41-4b2f-84e4-c57b04765dcc":{"name":"inferno","sourceUrl":null,"frameSize":{"x":60,"y":145},"frameCount":4,"looping":true,"frameDelay":2,"version":".fuu3PZ9Zjg94aksvyk5aagMFJyGeklQ","loadedFromSource":true,"saved":true,"sourceSize":{"x":180,"y":290},"rootRelativePath":"assets/03368dbd-bd41-4b2f-84e4-c57b04765dcc.png"},"71587cad-a8a6-48fb-992e-c7732dc0ad14":{"name":"storyteller","sourceUrl":null,"frameSize":{"x":60,"y":145},"frameCount":2,"looping":true,"frameDelay":3,"version":"y8bIWPXi3GKZyKduilz2VdCMbzEQLfTx","loadedFromSource":true,"saved":true,"sourceSize":{"x":120,"y":145},"rootRelativePath":"assets/71587cad-a8a6-48fb-992e-c7732dc0ad14.png"},"694a61c6-7014-4489-9b1d-d427eb83d92a":{"name":"skeleton","sourceUrl":null,"frameSize":{"x":60,"y":145},"frameCount":2,"looping":true,"frameDelay":10,"version":"XEwM6Ut9vZDD1CppLUoljOWfClEaY23u","loadedFromSource":true,"saved":true,"sourceSize":{"x":120,"y":145},"rootRelativePath":"assets/694a61c6-7014-4489-9b1d-d427eb83d92a.png"},"81e8d26c-18a8-498e-b496-313892faaef3":{"name":"nerd","sourceUrl":null,"frameSize":{"x":70,"y":145},"frameCount":2,"looping":true,"frameDelay":5,"version":"vt_49KXkQuJSOmEJGPMmIMelTioOOlk2","loadedFromSource":true,"saved":true,"sourceSize":{"x":140,"y":145},"rootRelativePath":"assets/81e8d26c-18a8-498e-b496-313892faaef3.png"},"a3649ce6-7661-432e-ba6b-bd2c45a3cdc1":{"name":"nerd_slam","sourceUrl":null,"frameSize":{"x":237,"y":193},"frameCount":11,"looping":true,"frameDelay":2,"version":"YevPTR6yF3LU7hiyqdn5Ko1kpX9xGZkS","loadedFromSource":true,"saved":true,"sourceSize":{"x":711,"y":772},"rootRelativePath":"assets/a3649ce6-7661-432e-ba6b-bd2c45a3cdc1.png"},"d167f7c9-17f3-41f0-920f-932a3f50889f":{"name":"punch","sourceUrl":null,"frameSize":{"x":80,"y":39},"frameCount":1,"looping":true,"frameDelay":12,"version":"I.30OPqAVYovlg8Qw3lHlvHYHmgDkkbd","loadedFromSource":true,"saved":true,"sourceSize":{"x":80,"y":39},"rootRelativePath":"assets/d167f7c9-17f3-41f0-920f-932a3f50889f.png"},"87ad0a97-8429-44f9-83ca-2140f7d0e665":{"name":"bone","sourceUrl":null,"frameSize":{"x":146,"y":39},"frameCount":1,"looping":true,"frameDelay":12,"version":"NPH4eFYY9Ew5p77p_k_qiowAW446CVaK","loadedFromSource":true,"saved":true,"sourceSize":{"x":146,"y":39},"rootRelativePath":"assets/87ad0a97-8429-44f9-83ca-2140f7d0e665.png"},"b9e888fb-ee28-4044-b19f-2fc8656bc117":{"name":"bone_altar","sourceUrl":null,"frameSize":{"x":400,"y":500},"frameCount":3,"looping":true,"frameDelay":5,"version":"5ahywp4PRsMkz.olYyRXaflL8YXM24br","loadedFromSource":true,"saved":true,"sourceSize":{"x":800,"y":1000},"rootRelativePath":"assets/b9e888fb-ee28-4044-b19f-2fc8656bc117.png"},"d940c31e-aa95-49cc-bab1-ed75d171dc69":{"name":"trumpet","sourceUrl":null,"frameSize":{"x":133,"y":42},"frameCount":1,"looping":true,"frameDelay":12,"version":"tADSfsHn2Sw94f1kXB6zorRSI6NcamGW","loadedFromSource":true,"saved":true,"sourceSize":{"x":133,"y":42},"rootRelativePath":"assets/d940c31e-aa95-49cc-bab1-ed75d171dc69.png"},"a39902ae-730e-4966-8e78-07b0d55708df":{"name":"portal","sourceUrl":null,"frameSize":{"x":96,"y":96},"frameCount":3,"looping":true,"frameDelay":5,"version":"OD80F80lJ.ZTnHEuiKzvCSbJxPBE.viQ","loadedFromSource":true,"saved":true,"sourceSize":{"x":192,"y":192},"rootRelativePath":"assets/a39902ae-730e-4966-8e78-07b0d55708df.png"},"28e53831-ae79-4075-a410-6afd2faf1a1f":{"name":"portal_red","sourceUrl":null,"frameSize":{"x":96,"y":96},"frameCount":3,"looping":true,"frameDelay":5,"version":"8BV5Dkx3csNjp81_MIMWt3VFw6BspV_D","loadedFromSource":true,"saved":true,"sourceSize":{"x":192,"y":192},"rootRelativePath":"assets/28e53831-ae79-4075-a410-6afd2faf1a1f.png"},"d1c7aa02-79ec-4b0e-8ad4-4835d160d0a3":{"name":"spike","sourceUrl":null,"frameSize":{"x":100,"y":60},"frameCount":5,"looping":true,"frameDelay":1,"version":"tYwYtdJ9vb9ngCd2tnT5jnjCspBIB_ui","loadedFromSource":true,"saved":true,"sourceSize":{"x":200,"y":180},"rootRelativePath":"assets/d1c7aa02-79ec-4b0e-8ad4-4835d160d0a3.png"},"48b31173-7858-4141-9fbb-8861e6bc7cab":{"name":"shadowshift","sourceUrl":null,"frameSize":{"x":110,"y":32},"frameCount":2,"looping":true,"frameDelay":2,"version":".mH98rAzIscDjeqD3o7Vi1QobLaWSAAz","loadedFromSource":true,"saved":true,"sourceSize":{"x":110,"y":64},"rootRelativePath":"assets/48b31173-7858-4141-9fbb-8861e6bc7cab.png"},"9ab22953-b522-4411-b5fa-5438b7d2cda6":{"name":"shadowblade","sourceUrl":null,"frameSize":{"x":140,"y":43},"frameCount":2,"looping":true,"frameDelay":2,"version":"NNtCD5mKKr7NcbrlMtdyYcGwIrcU2Ppw","loadedFromSource":true,"saved":true,"sourceSize":{"x":140,"y":86},"rootRelativePath":"assets/9ab22953-b522-4411-b5fa-5438b7d2cda6.png"},"01bfd144-3537-4af4-ace1-a626378e78f1":{"name":"shadowslice","sourceUrl":null,"frameSize":{"x":798,"y":26},"frameCount":11,"looping":true,"frameDelay":1,"version":"wn5R4kOW9iWGQ_Ch2bYhEfOYbqq9VuyV","loadedFromSource":true,"saved":true,"sourceSize":{"x":798,"y":286},"rootRelativePath":"assets/01bfd144-3537-4af4-ace1-a626378e78f1.png"},"92859af5-e013-49b0-b7e8-f3a208ca8359":{"name":"sabillon","sourceUrl":null,"frameSize":{"x":91,"y":98},"frameCount":1,"looping":false,"frameDelay":12,"version":"V6PRWpDHoZTOCYyGhfJoDvFHILJCsF1q","loadedFromSource":true,"saved":true,"sourceSize":{"x":91,"y":98},"rootRelativePath":"assets/92859af5-e013-49b0-b7e8-f3a208ca8359.png"},"14686653-b669-4e5e-b354-6be5eb21af01":{"name":"sabilloncharge","sourceUrl":null,"frameSize":{"x":300,"y":50},"frameCount":7,"looping":true,"frameDelay":1,"version":"nIONSrv3YUAB64_PXo7kadRohCJStxpZ","loadedFromSource":true,"saved":true,"sourceSize":{"x":300,"y":350},"rootRelativePath":"assets/14686653-b669-4e5e-b354-6be5eb21af01.png"},"ae931837-1011-4a6b-b68d-8aed781e18c8":{"name":"sabillonlaser","sourceUrl":null,"frameSize":{"x":300,"y":50},"frameCount":3,"looping":true,"frameDelay":1,"version":"8JTD.2KTBLsmN.mWB15tu7O481i.Y923","loadedFromSource":true,"saved":true,"sourceSize":{"x":300,"y":150},"rootRelativePath":"assets/ae931837-1011-4a6b-b68d-8aed781e18c8.png"},"c685cfb1-5a1b-4284-9ff7-a7b94e61e329":{"name":"magicbullet","sourceUrl":null,"frameSize":{"x":99,"y":19},"frameCount":1,"looping":true,"frameDelay":12,"version":"Gi6S4UAbjGEHyVaCKgdjbLXfgPbm6EaF","loadedFromSource":true,"saved":true,"sourceSize":{"x":99,"y":19},"rootRelativePath":"assets/c685cfb1-5a1b-4284-9ff7-a7b94e61e329.png"},"ac7e9a91-9c27-4c2c-86bf-ce59098bbd6e":{"name":"fireball","sourceUrl":null,"frameSize":{"x":74,"y":50},"frameCount":4,"looping":true,"frameDelay":2,"version":"8zNiX5tXDeGArK_ABbL2Z2t3kLuQvYY.","loadedFromSource":true,"saved":true,"sourceSize":{"x":148,"y":100},"rootRelativePath":"assets/ac7e9a91-9c27-4c2c-86bf-ce59098bbd6e.png"},"55158382-5eff-4ff9-b9f1-54370e465e21":{"name":"fireballboom","sourceUrl":null,"frameSize":{"x":100,"y":100},"frameCount":2,"looping":true,"frameDelay":2,"version":"nHzsJsFF.Frvvdy..YW0ilVkptMF8Rll","loadedFromSource":true,"saved":true,"sourceSize":{"x":100,"y":200},"rootRelativePath":"assets/55158382-5eff-4ff9-b9f1-54370e465e21.png"},"8df1e1ad-f4a9-4e69-97a4-3c8810b01585":{"name":"blobattack","sourceUrl":null,"frameSize":{"x":118,"y":117},"frameCount":2,"looping":true,"frameDelay":3,"version":"f0KL78flIhUKJ8b_7.cPSCctv_tzsWEl","loadedFromSource":true,"saved":true,"sourceSize":{"x":118,"y":234},"rootRelativePath":"assets/8df1e1ad-f4a9-4e69-97a4-3c8810b01585.png"},"11ba5d02-a37d-45de-9667-2aaeaf2e808c":{"name":"blob","sourceUrl":null,"frameSize":{"x":81,"y":55},"frameCount":2,"looping":true,"frameDelay":5,"version":"_PS77XBdqOm7AyhiFMoUsfKkLwfIwyAJ","loadedFromSource":true,"saved":true,"sourceSize":{"x":81,"y":110},"rootRelativePath":"assets/11ba5d02-a37d-45de-9667-2aaeaf2e808c.png"},"bfd0407f-5200-4bd2-b0ad-76e34d127f7f":{"name":"flying rock","sourceUrl":null,"frameSize":{"x":120,"y":73},"frameCount":4,"looping":true,"frameDelay":2,"version":"_9JCdcb0nmsJp3AVTSuntl7.b1WIQ8FF","loadedFromSource":true,"saved":true,"sourceSize":{"x":240,"y":146},"rootRelativePath":"assets/bfd0407f-5200-4bd2-b0ad-76e34d127f7f.png"},"132c0d04-3da1-488b-bdc9-39988cf1dc36":{"name":"platform","sourceUrl":null,"frameSize":{"x":110,"y":19},"frameCount":1,"looping":true,"frameDelay":12,"version":"47hZQmDwrLcNZZhOJe0gjK.ejBn3tQty","loadedFromSource":true,"saved":true,"sourceSize":{"x":110,"y":19},"rootRelativePath":"assets/132c0d04-3da1-488b-bdc9-39988cf1dc36.png"},"f55d4829-fade-4ef0-b446-6c43a9e00c5b":{"name":"chomper","sourceUrl":null,"frameSize":{"x":100,"y":100},"frameCount":11,"looping":true,"frameDelay":1,"version":"KkMD79aK9hQwPO6wyceGv6zfk6697MOb","loadedFromSource":true,"saved":true,"sourceSize":{"x":300,"y":400},"rootRelativePath":"assets/f55d4829-fade-4ef0-b446-6c43a9e00c5b.png"},"fe9e4e7e-16d4-42e8-8d6f-899e2e223a6e":{"name":"snowbody","sourceUrl":null,"frameSize":{"x":100,"y":150},"frameCount":3,"looping":true,"frameDelay":4,"version":"Rf1jJBebQwZSumCpbYlwLw6fXAdUaBeV","loadedFromSource":true,"saved":true,"sourceSize":{"x":200,"y":300},"rootRelativePath":"assets/fe9e4e7e-16d4-42e8-8d6f-899e2e223a6e.png"},"c86b3b30-9a54-4759-a587-c6bf9b622ab8":{"name":"snowhead","sourceUrl":null,"frameSize":{"x":100,"y":100},"frameCount":2,"looping":true,"frameDelay":5,"version":"bMOEYtVT0w3oYLrrZw2hJSGnJbBNCsxT","loadedFromSource":true,"saved":true,"sourceSize":{"x":100,"y":200},"rootRelativePath":"assets/c86b3b30-9a54-4759-a587-c6bf9b622ab8.png"},"45c9e732-56f2-4e72-bee3-bb96c440bea8":{"name":"snowhat","sourceUrl":null,"frameSize":{"x":800,"y":99},"frameCount":4,"looping":true,"frameDelay":2,"version":"hXgEqMYIW.gKa9EgS8OXCEdMF4GdPzo.","loadedFromSource":true,"saved":true,"sourceSize":{"x":800,"y":396},"rootRelativePath":"assets/45c9e732-56f2-4e72-bee3-bb96c440bea8.png"},"826b2bbf-c0ac-4ab7-9261-5b0eb953bc25":{"name":"boom","sourceUrl":null,"frameSize":{"x":800,"y":400},"frameCount":6,"looping":true,"frameDelay":1,"version":"Nf5S2nONbQslosYGPA8z13kqsitsWwAw","loadedFromSource":true,"saved":true,"sourceSize":{"x":1600,"y":1200},"rootRelativePath":"assets/826b2bbf-c0ac-4ab7-9261-5b0eb953bc25.png"},"3d831c75-803c-4519-bf80-c1a85d32818e":{"name":"aydenboom","sourceUrl":null,"frameSize":{"x":782,"y":150},"frameCount":6,"looping":true,"frameDelay":1,"version":"o4pB1K1LVW77JDxrLY7QfiC8wmz.VARm","loadedFromSource":true,"saved":true,"sourceSize":{"x":782,"y":900},"rootRelativePath":"assets/3d831c75-803c-4519-bf80-c1a85d32818e.png"},"8e1e8fcb-c3ed-40b8-8d15-489a2801e0f8":{"name":"darkcircle","sourceUrl":null,"frameSize":{"x":120,"y":120},"frameCount":6,"looping":true,"frameDelay":1,"version":"_z_fzZwmdNQdWnT3yomMXBZ3CaBRbD9I","loadedFromSource":true,"saved":true,"sourceSize":{"x":240,"y":360},"rootRelativePath":"assets/8e1e8fcb-c3ed-40b8-8d15-489a2801e0f8.png"},"2dcb8bd1-6e99-4516-b3e6-4feb5edbc27c":{"name":"voidopening","sourceUrl":null,"frameSize":{"x":92,"y":200},"frameCount":5,"looping":true,"frameDelay":1,"version":"ARM8HyvvxqS.amQB4pe57MScVGl1vlOv","loadedFromSource":true,"saved":true,"sourceSize":{"x":276,"y":400},"rootRelativePath":"assets/2dcb8bd1-6e99-4516-b3e6-4feb5edbc27c.png"},"2851b354-b34f-4388-b081-06366f6459ef":{"name":"hauntedsword","sourceUrl":null,"frameSize":{"x":190,"y":50},"frameCount":3,"looping":true,"frameDelay":1,"version":"LG5fDhWPLgYwm4HV_CB6ErDX.h4cg7Kf","loadedFromSource":true,"saved":true,"sourceSize":{"x":190,"y":150},"rootRelativePath":"assets/2851b354-b34f-4388-b081-06366f6459ef.png"},"dca6c228-46b0-4c03-a328-8368a1ca5bd9":{"name":"emperor","sourceUrl":null,"frameSize":{"x":92,"y":176},"frameCount":4,"looping":true,"frameDelay":3,"version":"MkFjaAcY7F7TErgbiUlgZYeD59fh9hfn","loadedFromSource":true,"saved":true,"sourceSize":{"x":276,"y":352},"rootRelativePath":"assets/dca6c228-46b0-4c03-a328-8368a1ca5bd9.png"},"27026b3f-1f1c-47d1-91ee-9c7245015741":{"name":"emperoroar","sourceUrl":null,"frameSize":{"x":92,"y":176},"frameCount":6,"looping":true,"frameDelay":1,"version":"RnRki0kH0CI52aMAPkSVI8sdgeNu3GZI","loadedFromSource":true,"saved":true,"sourceSize":{"x":276,"y":352},"rootRelativePath":"assets/27026b3f-1f1c-47d1-91ee-9c7245015741.png"},"02279051-b940-4599-b3be-f3ae5750b93e":{"name":"emperorflame","sourceUrl":null,"frameSize":{"x":115,"y":176},"frameCount":6,"looping":true,"frameDelay":2,"version":"S90eidlLTNfP.R8DsUPvpISOizSs2.c3","loadedFromSource":true,"saved":true,"sourceSize":{"x":345,"y":352},"rootRelativePath":"assets/02279051-b940-4599-b3be-f3ae5750b93e.png"},"6d4c57f2-d162-4074-82ca-1c37d34c3108":{"name":"p_pretty","sourceUrl":null,"frameSize":{"x":93,"y":136},"frameCount":6,"looping":true,"frameDelay":5,"version":"IWC7jRFAG2DjeHde2kqB.GWUlJk0TFAk","loadedFromSource":true,"saved":true,"sourceSize":{"x":279,"y":272},"rootRelativePath":"assets/6d4c57f2-d162-4074-82ca-1c37d34c3108.png"},"fa9ace68-9891-4e2c-b96f-3549f647ce3f":{"name":"heart","sourceUrl":null,"frameSize":{"x":74,"y":74},"frameCount":1,"looping":true,"frameDelay":12,"version":"yiWQoa8yO7hk0Z.5FTCGcpot2zESNZkX","loadedFromSource":true,"saved":true,"sourceSize":{"x":74,"y":74},"rootRelativePath":"assets/fa9ace68-9891-4e2c-b96f-3549f647ce3f.png"},"8cd48bd6-4448-4434-90f6-26e51586254b":{"name":"dragon","sourceUrl":null,"frameSize":{"x":285,"y":305},"frameCount":6,"looping":true,"frameDelay":2,"version":"6_F00HQP3maSzO6y6m._sMM34vWwvIiw","loadedFromSource":true,"saved":true,"sourceSize":{"x":855,"y":610},"rootRelativePath":"assets/8cd48bd6-4448-4434-90f6-26e51586254b.png"},"ac13d0d4-4ce1-4f6d-b36b-95cbe80aa93f":{"name":"book","sourceUrl":null,"frameSize":{"x":100,"y":150},"frameCount":1,"looping":true,"frameDelay":12,"version":"VcOl6EWa.jjWSWi2Fz9.42TeAmpRfAjJ","loadedFromSource":true,"saved":true,"sourceSize":{"x":100,"y":150},"rootRelativePath":"assets/ac13d0d4-4ce1-4f6d-b36b-95cbe80aa93f.png"},"c1b14460-6611-40f5-8e18-5742a3e98bda":{"name":"slash","sourceUrl":null,"frameSize":{"x":144,"y":164},"frameCount":9,"looping":true,"frameDelay":2,"version":"Cy0Ieg6hRpZZT1G_QwBpa9s_0sGduR.O","loadedFromSource":true,"saved":true,"sourceSize":{"x":432,"y":492},"rootRelativePath":"assets/c1b14460-6611-40f5-8e18-5742a3e98bda.png"},"573a20ef-50be-4aa2-ae11-213ee875a40a":{"name":"flask","sourceUrl":null,"frameSize":{"x":100,"y":100},"frameCount":3,"looping":true,"frameDelay":4,"version":"bYKAjFI0KlIfTN.Xj6k3z_2a0W78.Z3Q","loadedFromSource":true,"saved":true,"sourceSize":{"x":200,"y":200},"rootRelativePath":"assets/573a20ef-50be-4aa2-ae11-213ee875a40a.png"},"9e9aad47-243c-4851-b4a7-0fcb29d24ecb":{"name":"halo","sourceUrl":null,"frameSize":{"x":200,"y":100},"frameCount":8,"looping":true,"frameDelay":2,"version":"I.rp2uxw.C5EPuVsjzfCXJ6P7xp2bx.C","loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/9e9aad47-243c-4851-b4a7-0fcb29d24ecb.png"},"934e35ba-6241-4dd7-b9a3-321b3285ca5b":{"name":"cloud","sourceUrl":null,"frameSize":{"x":292,"y":97},"frameCount":1,"looping":true,"frameDelay":12,"version":"S4gmotTjSYJOAywjYuOoAOjbM2z6JoYu","loadedFromSource":true,"saved":true,"sourceSize":{"x":292,"y":97},"rootRelativePath":"assets/934e35ba-6241-4dd7-b9a3-321b3285ca5b.png"},"166db097-4c12-43f6-a2ea-fce15abe28d8":{"name":"lightning","sourceUrl":null,"frameSize":{"x":87,"y":191},"frameCount":12,"looping":true,"frameDelay":1,"version":"mSr3WLd7XoYc08UbYiq3PXRikThCTp_k","loadedFromSource":true,"saved":true,"sourceSize":{"x":435,"y":573},"rootRelativePath":"assets/166db097-4c12-43f6-a2ea-fce15abe28d8.png"},"f5f6afbf-097a-4298-abee-4217d3804c06":{"name":"lightning2","sourceUrl":null,"frameSize":{"x":174,"y":382},"frameCount":6,"looping":true,"frameDelay":1,"version":"RZOJLgCZgvqqrbUZ7TeeSFbdSN4D2u9P","loadedFromSource":true,"saved":true,"sourceSize":{"x":696,"y":764},"rootRelativePath":"assets/f5f6afbf-097a-4298-abee-4217d3804c06.png"},"d9ca898d-609b-4366-b30a-05fa762df108":{"name":"scythe","sourceUrl":null,"frameSize":{"x":174,"y":300},"frameCount":1,"looping":true,"frameDelay":12,"version":"2FEhRALvvZ1ugGbYNHuGo7ad_UklTFcU","loadedFromSource":true,"saved":true,"sourceSize":{"x":174,"y":300},"rootRelativePath":"assets/d9ca898d-609b-4366-b30a-05fa762df108.png"},"b418a30d-a7e0-472e-ad64-f71a1ec1fe0d":{"name":"shelf","sourceUrl":null,"frameSize":{"x":300,"y":300},"frameCount":1,"looping":true,"frameDelay":12,"version":"EVJaj117YqU72w.ubbyhZY96COdYUAPr","loadedFromSource":true,"saved":true,"sourceSize":{"x":300,"y":300},"rootRelativePath":"assets/b418a30d-a7e0-472e-ad64-f71a1ec1fe0d.png"},"3e4ceabf-781d-41f2-98dc-0397cbe4231e":{"name":"end","sourceUrl":null,"frameSize":{"x":800,"y":800},"frameCount":2,"looping":true,"frameDelay":60,"version":"L2h3JfvCQVzrfigIGSr1d2YRaOS693V.","loadedFromSource":true,"saved":true,"sourceSize":{"x":800,"y":1600},"rootRelativePath":"assets/3e4ceabf-781d-41f2-98dc-0397cbe4231e.png"},"7040be17-b580-4219-8c39-12e4407c4c5d":{"name":"fart cloud","sourceUrl":null,"frameSize":{"x":85,"y":54},"frameCount":6,"looping":true,"frameDelay":5,"version":"QFSgMfQq7CPWkhWqXgXdhX8GuOe2yrgd","loadedFromSource":true,"saved":true,"sourceSize":{"x":170,"y":162},"rootRelativePath":"assets/7040be17-b580-4219-8c39-12e4407c4c5d.png"},"d68fbd9a-15f1-4093-a31b-f267ded4662f":{"name":"champion","sourceUrl":null,"frameSize":{"x":108,"y":148},"frameCount":2,"looping":true,"frameDelay":20,"version":"RGbhVT1hl05GUgf9kdPgW117mOXu5neW","loadedFromSource":true,"saved":true,"sourceSize":{"x":216,"y":148},"rootRelativePath":"assets/d68fbd9a-15f1-4093-a31b-f267ded4662f.png"},"c7c6aa05-d582-45c2-a4b8-d17dcdd551db":{"name":"champion_stomp","sourceUrl":null,"frameSize":{"x":108,"y":148},"frameCount":5,"looping":false,"frameDelay":10,"version":"WRLXKT_rp.kqRXlDJdewYNo2.axUF90s","loadedFromSource":true,"saved":true,"sourceSize":{"x":324,"y":296},"rootRelativePath":"assets/c7c6aa05-d582-45c2-a4b8-d17dcdd551db.png"},"5824d687-f8c8-419b-acde-49ef42d3d0f1":{"name":"champion_slash","sourceUrl":null,"frameSize":{"x":350,"y":350},"frameCount":7,"looping":false,"frameDelay":2,"version":"YZtgs3pEN_3koK0kZcEAFxrF0xQmDnkP","loadedFromSource":true,"saved":true,"sourceSize":{"x":1050,"y":1050},"rootRelativePath":"assets/5824d687-f8c8-419b-acde-49ef42d3d0f1.png"},"a085091c-f0c8-43a7-88fa-257173e891f0":{"name":"axe","sourceUrl":null,"frameSize":{"x":105,"y":106},"frameCount":1,"looping":false,"frameDelay":12,"version":"TOdNUOzo9wtZYopshAgZ6dgLLTKfhq4.","loadedFromSource":true,"saved":true,"sourceSize":{"x":105,"y":106},"rootRelativePath":"assets/a085091c-f0c8-43a7-88fa-257173e891f0.png"},"e3f0332c-1606-480c-8e79-52fdcd4c3e6f":{"name":"champion_walk","sourceUrl":null,"frameSize":{"x":108,"y":148},"frameCount":7,"looping":true,"frameDelay":5,"version":"Riqbk2RI5ayJH70p32mEaaFDFi4XTeM7","loadedFromSource":true,"saved":true,"sourceSize":{"x":324,"y":444},"rootRelativePath":"assets/e3f0332c-1606-480c-8e79-52fdcd4c3e6f.png"},"ae483b9b-51b1-4222-831c-f494c94b50c9":{"name":"tower_monster","sourceUrl":null,"frameSize":{"x":600,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"fjed1mQvBhE3b_B2CTrd5xQf0hPvhDNO","loadedFromSource":true,"saved":true,"sourceSize":{"x":600,"y":400},"rootRelativePath":"assets/ae483b9b-51b1-4222-831c-f494c94b50c9.png"},"21a2f9f8-7958-4759-a995-ac1f59238f10":{"name":"wave","sourceUrl":null,"frameSize":{"x":86,"y":87},"frameCount":4,"looping":true,"frameDelay":1,"version":"G4iRkitGkJCi0GVpM.6FvDhFpQHS1ZTa","loadedFromSource":true,"saved":true,"sourceSize":{"x":172,"y":174},"rootRelativePath":"assets/21a2f9f8-7958-4759-a995-ac1f59238f10.png"},"5edbb4bb-493c-41d7-be23-d6c320416f2c":{"name":"heatwave","sourceUrl":null,"frameSize":{"x":210,"y":68},"frameCount":3,"looping":true,"frameDelay":1,"version":"jwzDq6TXBC2CPreX4VN1Z5NVM6sWGHjV","loadedFromSource":true,"saved":true,"sourceSize":{"x":210,"y":204},"rootRelativePath":"assets/5edbb4bb-493c-41d7-be23-d6c320416f2c.png"},"70549242-0c4d-486a-bd96-c3ac636731fe":{"name":"flame_pillar","sourceUrl":null,"frameSize":{"x":210,"y":68},"frameCount":3,"looping":true,"frameDelay":1,"version":"ZGfltp.TC.dcYWQXl1vLqSn7u9GZYlAI","loadedFromSource":true,"saved":true,"sourceSize":{"x":210,"y":204},"rootRelativePath":"assets/70549242-0c4d-486a-bd96-c3ac636731fe.png"},"93298b83-7f78-41b9-8f94-ea1306f6a3c6":{"name":"re_tower_button","sourceUrl":null,"frameSize":{"x":200,"y":200},"frameCount":2,"looping":false,"frameDelay":4,"version":"0bC.Bb_NBFMz_GJMW8bs1W7nvnH9k6KB","loadedFromSource":true,"saved":true,"sourceSize":{"x":200,"y":400},"rootRelativePath":"assets/93298b83-7f78-41b9-8f94-ea1306f6a3c6.png"},"aeb2894a-02c8-493c-82c3-b407489a27bd":{"name":"light_blade","sourceUrl":null,"frameSize":{"x":97,"y":15},"frameCount":4,"looping":true,"frameDelay":2,"version":"EoscuK6108yljKt1xKAlumh9R8h0he2L","loadedFromSource":true,"saved":true,"sourceSize":{"x":97,"y":60},"rootRelativePath":"assets/aeb2894a-02c8-493c-82c3-b407489a27bd.png"},"fa7f6320-52c6-437b-9ff7-6c4dff2e3cf8":{"name":"8ball","sourceUrl":null,"frameSize":{"x":100,"y":100},"frameCount":10,"looping":true,"frameDelay":3,"version":"S7tHPnr304C8oZag3S71MF22xnlBcnrT","loadedFromSource":true,"saved":true,"sourceSize":{"x":300,"y":400},"rootRelativePath":"assets/fa7f6320-52c6-437b-9ff7-6c4dff2e3cf8.png"},"41b2b92a-3cdb-437f-9cdf-94c9683a819e":{"name":"cue_shot","sourceUrl":null,"frameSize":{"x":300,"y":100},"frameCount":9,"looping":true,"frameDelay":1,"version":"zOrjOhZ1JZnhHQg_mbW1FiEGjVHbfvFV","loadedFromSource":true,"saved":true,"sourceSize":{"x":600,"y":500},"rootRelativePath":"assets/41b2b92a-3cdb-437f-9cdf-94c9683a819e.png"},"94678c05-0132-4919-b2a8-ef3077037180":{"name":"trident","sourceUrl":null,"frameSize":{"x":260,"y":100},"frameCount":1,"looping":true,"frameDelay":12,"version":"IbefW2j0zf7__cUwtOoMObeX3pfdSCzN","loadedFromSource":true,"saved":true,"sourceSize":{"x":260,"y":100},"rootRelativePath":"assets/94678c05-0132-4919-b2a8-ef3077037180.png"},"b7d6b77f-0797-46e1-a546-969401c58013":{"name":"bite","sourceUrl":null,"frameSize":{"x":200,"y":150},"frameCount":11,"looping":true,"frameDelay":2,"version":"ddWlbZ6rYiiBUjRMAgEuokLc1Y9x1plJ","loadedFromSource":true,"saved":true,"sourceSize":{"x":600,"y":600},"rootRelativePath":"assets/b7d6b77f-0797-46e1-a546-969401c58013.png"}}};
  var orderedKeys = animationListJSON.orderedKeys;
  var allAnimationsSingleFrame = false;
  orderedKeys.forEach(function (key) {
    var props = animationListJSON.propsByKey[key];
    var frameCount = allAnimationsSingleFrame ? 1 : props.frameCount;
    var image = loadImage(props.rootRelativePath, function () {
      var spriteSheet = loadSpriteSheet(
          image,
          props.frameSize.x,
          props.frameSize.y,
          frameCount
      );
      p5Inst._predefinedSpriteAnimations[props.name] = loadAnimation(spriteSheet);
      p5Inst._predefinedSpriteAnimations[props.name].looping = props.looping;
      p5Inst._predefinedSpriteAnimations[props.name].frameDelay = props.frameDelay;
    });
  });

  function wrappedExportedCode(stage) {
    if (stage === 'preload') {
      if (setup !== window.setup) {
        window.setup = setup;
      } else {
        return;
      }
    }
// -----

var bgmob = createSprite(1000, 200);
var bg1 = createSprite(200, 200);
var misc = createSprite(200, 200);
bg1.setAnimation("tower_base");
var iwall1 = createSprite(-10, 200);
iwall1.setAnimation("iwall1");
var iwall2 = createSprite(410, 200);
iwall2.setAnimation("iwall1");
var iwall3 = createSprite(200, -40);
iwall3.setAnimation("iwall2");
var iwall4 = createSprite(200, 440);
iwall4.setAnimation("iwall2");
var portal = createSprite(200, 335);
portal.scale = 1.2;
portal.setAnimation("portal");
portal.setCollider("rectangle", -1, 10, 35, 55);
var bonealtar = createSprite(85, 325);
bonealtar.scale = 0.25;
bonealtar.setAnimation("bone_altar");
var platform1 = createSprite(200, 450);
platform1.setAnimation("platform");
var iwalls = createGroup();
iwalls.add(iwall1);
iwalls.add(iwall2);
iwalls.add(iwall3);
iwalls.add(iwall4);
var obs = createGroup();
obs.add(iwall1);
obs.add(iwall2);
obs.add(iwall3);
obs.add(iwall4);
obs.add(platform1);
var sabillon = createSprite(200, 335);
var sabillon1atk = createSprite(1000, 200);
sabillon1atk.setCollider("rectangle", 75, -5, 150, 40);
sabillon.scale = 0.9;
sabillon.setAnimation("sabillon");
sabillon.setCollider("rectangle", 0, 0, 45, 95);
var nerd1 = createSprite(1000,200);
var nerd1atk = createSprite(1000,200);
var skeleton1 = createSprite(1000,200);
var skeleton1atk = createSprite(1000,200);
var skeleton2 = createSprite(1000,200);
var skeleton2atk = createSprite(1000,200);
var blob = createSprite(1000,200);
var rock1 = createSprite(1000,200);
var chomper1 = createSprite(1000,200);
var snowbody = createSprite(1000,200);
var snowhead = createSprite(1000,200);
var snowhat = createSprite(1000,200);
var sword1 = createSprite(1000,200);
var emperor = createSprite(1000,200);
var princess1 = createSprite(1000,200);
var princess1atk = createSprite(1000,200);
var storyteller = createSprite(1000,200);
var storytelleratk1 = createSprite(1000,200);
var dragon1 = createSprite(1000,200);
var dragon1atk = createSprite(1000,200);
var inferno = createSprite(1000,200);
var infernoatk = createSprite(1000,200);
var socp1 = createSprite(1000,200);
var socp1atk = createSprite(1000,200);
var cloud1 = createSprite(1000,200);
var cloud1atk = createSprite(1000,200);
var cloud2 = createSprite(1000,200);
var cloud2atk = createSprite(1000,200);
var cloud = createSprite(1000,200);
cloud.scale = 0.01;
var cloudatk = createSprite(1000,200);
var nerd = createSprite(1000,200);
var nerdatk = createSprite(1000,200);
var nerdatk2 = createSprite(1000,200);
var champ = createSprite(1000,200);
var champatk = createSprite(1000,200);
var npcs = createGroup();
npcs.add(nerd1);
npcs.add(skeleton1);
npcs.add(skeleton2);
npcs.add(sabillon);
npcs.add(blob);
npcs.add(rock1);
npcs.add(chomper1);
npcs.add(snowbody);
npcs.add(snowhead);
npcs.add(snowhat);
npcs.add(sword1);
npcs.add(emperor);
npcs.add(princess1);
npcs.add(storyteller);
npcs.add(dragon1);
npcs.add(inferno);
npcs.add(socp1);
npcs.add(cloud1);
npcs.add(cloud2);
npcs.add(cloud);
npcs.add(nerd);
npcs.add(champ);
var blessing = createSprite(1000,200);
blessing.scale = 0.4;
var player1 = createSprite(200,200);
player1.scale = 0.4;
var halo = createSprite(1000,200);
halo.scale = 0.15;
halo.setAnimation("halo");
var weapon1 = createSprite(1000,200);
var weapon2 = createSprite(1000,200);
//npc stuff
//sabillon npc
var sabillon1hp = 1;
var sabillon1maxhp = 1;
var sabillon1combot = 0;
var sabillon1attackt = 0;
var sabillon1dir = 0;
var sabillon1loottable = 0;
var marketopen = 0;
//nerd 1 npc
var nerd1hp = 1;
var nerd1maxhp = 1;
var nerd1combot = 0;
var nerd1attackt = 0;
var nerd1dir = 0;
var nerd1loottable = 0;
//skeleton npc
var skeleton1hp = 0;
var skeleton1maxhp = 0;
var skeleton1combot = 0;
var skeleton1attackt = 0;
var skeleton1dir = 0;
var skeleton1name = 0;
var skeleton1loottable = -1;
//skeleton 2 npc
var skeleton2hp = 0;
var skeleton2maxhp = 0;
var skeleton2combot = 0;
var skeleton2attackt = 0;
var skeleton2dir = 0;
var skeleton2name = 0;
var skeleton2loottable = -1;
//The blob npc
var blobhp = 1;
var blobmaxhp = 1;
var blobcombot = 0;
var blobattackt = 0;
var blobdir = 1;
var blobloottable = 0;
//Flying rock npc
var rock1hp = 1;
var rock1maxhp = 1;
var rock1combot = 0;
var rock1attackt = 0;
var rock1dir = 0;
var rock1loottable = 0;
//chomper npc
var chomper1hp = 1;
var chomper1maxhp = 1;
var chomper1combot = 0;
var chomper1attackt = 0;
var chomper1dir = 0;
var chomper1loottable = 0;
//Snowman npc
var snowmanhp = 1;
var snowmanmaxhp = 1;
var snowmancombot = 0;
var snowmanattackt = 0;
var snowmandir = 0;
var snowmanloottable = 0;
//Sword npc
var sword1hp = 0;
var sword1maxhp = 0;
var sword1combot = 0;
var sword1attackt = 0;
var sword1loottable = -1;
//Emperor npc
var emperorhp = 1;
var emperormaxhp = 1;
var emperorcombot = 0;
var emperorattackt = 0;
var emperordir = 0;
var emperorloottable = 0;
//princess npc
var princess1hp = 1;
var princess1maxhp = 1;
var princess1combot = 0;
var princess1attackt = 0;
var princess1dir = 0;
var princess1loottable = 0;
//storyteller npc
var storytellerhp = 0;
var storytellermaxhp = 0;
var storytellercombot = 0;
var storytellerattackt = 0;
var storytellerdir = 0;
var storytellerloottable = -1;
//dragon npc
var dragon1hp = 0;
var dragon1maxhp = 0;
var dragon1combot = 0;
var dragon1attackt = 0;
var dragon1dir = 0;
var dragon1loottable = -1;
//inferno npc
var infernohp = 1;
var infernomaxhp = 1;
var infernocombot = 0;
var infernoattack = 0;
var infernoattackt = 0;
var infernodir = 0;
var infernoloottable = 0;
//SOCP 1 npc
var socp1hp = 0;
var socp1maxhp = 0;
var socp1combot = 0;
var socp1attackt = 0;
var socp1dir = 0;
var socp1loottable = -1;
//cloud npc
var cloudhp = 0;
var cloudmaxhp = 0;
var cloudcombot = 0;
var cloudattackt = 0;
var cloudloottable = -1;
//cloud 1 npc
var cloud1hp = 0;
var cloud1maxhp = 0;
var cloud1combot = 0;
var cloud1attackt = 0;
var cloud1dir = 0;
//cloud 2 npc
var cloud2hp = 0;
var cloud2maxhp = 0;
var cloud2combot = 0;
var cloud2attackt = 0;
var cloud2dir = 0;
//nerd npc
var nerdhp = 0;
var nerdmaxhp = 0;
var nerddmgres = 0;
var nerdattack = 0;
var nerdattackdirx = 0;
var nerdattackdiry = 0;
var nerdcombot = 0;
var nerdattackt = 0;
var nerdattackt2 = 0;
var nerdclass = 0;
var nerddir = 0;
var nerdloottable = -1;
//champion npc
var champhp = 0;
var champmaxhp = 0;
var champattack = 1;
var champcombot = 0;
var champattackt = 0;
var champattackt2 = 0;
var champdir = 0;
var champloottable = -1;
//heights
var iwall4height = 100;
var platform1height = 19;
//player stuff
var info = 0;
var regenamount = 0;
var player1regent = 0;
var player1basehp = 1000;
var player1basestamina = 1000;
var player1addhp = 0;
var player1addstamina = 0;
var player1hp = 1000;
var player1maxhp = 1000;
var player1stamina = 1000;
var player1maxstamina = 1000;
var player1stun = 0;
var player1stunt = 0;
var player1maxjump = 1;
var player1jump = 0;
//class
var player1class = 0;
var champion = 0;
var player1combot = 0;
var player1attackt = 0;
var maxplayer1attackt = 0;
var player1attacksp = 0;
var player1attacksp2 = 0;
var attacks = 1;
var baseattackt = 0;
var maxbaseattackt = 0;
var attack1t = 0;
var maxattack1t = 0;
var attack2t = 0;
var maxattack2t = 0;
var attack3t = 0;
var maxattack3t = 0;
var attack4t = 0;
var maxattack4t = 0;
var ultcharge = 0;
var ultt = 0;
var ultimate = 0;
var maxultt = 0;
var hitnum = 0;
var player1dir = 1;
var weapon1dir = 1;
var weapon2dir = 1;
var dmmulti = 1;
var speedmulti = 1;
var coins = 75;
var healpricemulti = 1;
var shrinkUI = 13;
var upgrades = 0;
var openupgrades1 = 0;
var openupgrades2 = 0;
var openupgrades3 = 0;
var openupgrades4 = 0;
var openupgrades5 = 0;
var extraregenmulti = 0;
var extrastaminaregen = 0;
var revive = 0;
var revivet = 0;
var blessedt = 0;
var dragonbuff = 0;
var blessingattack = 0;
//floor stuff
var sabillonclick = 0;
var finalboss = 0;
var bloodtower = 0;
var gameend = 0;
var floornpcs = 0;
var floort = 1;
var fl = 1;
var fldecor = 101;
var fltype = 0;
if (fldecor >= 1 && fldecor <= 15) {
  misc.scale = 0.7;
}
var storytellerfight = 0;
var stslain = 0;
var bossround = 0;
var bossrush = 0;
var lastboss = 0;
var champfight = 0;
var flsave = 0;
var minutes = 0;
var seconds = 0;
var frame = 0;
var gameendt = 120;
var npcdmgmulti = 1;
var cx1 = 0;
var cy1 = 0;
var bgm1t = 0;
var csize1 = randomNumber(40, 150);
//Mod
var modon = 0;
var modadd = 1;
//re:tower
var retower_button = createSprite(2000, 50);
retower_button.setAnimation("re_tower_button");
retower_button.scale = 0.5;
var retower_menu = 0;
function draw() {
  if (blessedt > 0) {
    blessedt = blessedt - 1;
    dragonbuff = 1;
    blessing.setAnimation("fireball");
    blessing.x = player1.x;
    blessing.y = player1.y - 5;
    blessing.rotation = 90;
    if (blessing.scale > 1.2) {
      blessing.scale = blessing.scale - 0.05;
      blessing.alpha = blessing.alpha - 0.03;
    }
    if (blessedt % 6 == 1) {
      dragon_flames(5, blessing, 2);
    }
    if (blessedt % 30 == 1) {
      dragon_flames(15, bg1, 6);
      blessing.scale = 1.7;
      blessing.alpha = 0.75;
      player1hp = player1hp + 5;
    }
    if (skeleton1atk.isTouching(blessing)) {
      if (skeleton1atk.x > player1.x) {
        skeleton1atk.velocityX = 5 + bloodtower * 3;
      } else {
        skeleton1atk.velocityX = -5 + bloodtower * -3;
      }
      skeleton1atk.velocityY = -6;
    }
    if (skeleton2atk.isTouching(blessing)) {
      if (skeleton2atk.x > player1.x) {
        skeleton2atk.velocityX = 5 + bloodtower * 3;
      } else {
        skeleton2atk.velocityX = -5 + bloodtower * -3;
      }
      skeleton2atk.velocityY = -6;
    }
  } else {
    blessing.x = 1000;
    blessing.scale = 0.4;
    blessing.alpha = 1;
    dragonbuff = 0;
  }
  if (fl < 30 || (bossrush == 1 && fl < 10)) {
    if ((bgm1t == 0 && fltype == 2) && randomNumber(1, 9000) == 1) {
      bgm1t = 1;
    }
  }
  if (bgm1t >= 1 && bgm1t <= 521) {
    if (bgm1t == 1) {
      bgmob.setAnimation("tower_monster");
      bgmob.x = 1200;
      bgmob.y = 300;
      bgmob.scale = 2;
    }
    if (bgm1t >= 1 && bgm1t <= 210) {
      bgmob.x = bgmob.x - (4.4 - bgm1t * 0.0075);
      bgmob.y = bgmob.y + (1.45 - bgm1t * 0.011);
    }
    if (bgm1t >= 1 && bgm1t <= 230) {
      camera.x = randomNumber(199, 201);
      camera.y = randomNumber(199, 201);
    }
    if (bgm1t >= 311 && bgm1t <= 521) {
      camera.x = randomNumber(199, 201);
      camera.y = randomNumber(199, 201);
      bgmob.x = bgmob.x - (0.6 + bgm1t * 0.006);
      bgmob.y = bgmob.y - (-0.6 + bgm1t * 0.011);
    }
    bgm1t = bgm1t + 1;
    if (bgm1t == 521) {
      bgmob.y = -1000;
      blessedt = 1800;
      camera.x = 200;
      camera.y = 200;
      bgm1t = 0;
    }
  }
  if (mouseIsOver(player1) && keyWentDown("l")) {
    champion = 1;
  }
  player1maxhp = player1basehp + player1addhp;
  player1maxstamina = player1basestamina + player1addstamina;
  player1hp = Math.round(player1hp * 10) / 10;
  player1stamina = Math.round(player1stamina * 10) / 10;
  extraregenmulti = Math.round(extraregenmulti * 100) / 100;
  speedmulti = Math.round(speedmulti * 100) / 100;
  dmmulti = Math.round(dmmulti * 100) / 100;
  extrastaminaregen = Math.round(extrastaminaregen * 100) / 100;
  if ((floornpcs == 0 && keyDown("c")) && (keyDown("o") && keyDown("k"))) {
    bossround = 1;
  }
  if (nerdhp > 1 && nerdhp <= (nerdmaxhp * 0.5)) {
    nerdclass = 4;
  }
  if (nerdclass == 4) {
    finalboss = Math.round(finalboss * 100) / 100;
    if (finalboss < 1) {
      nerdattackt = 0;
      player1stunt = 2;
      finalboss = finalboss + 0.01;
      platform1.y = 2000;
    }
  }
  if (finalboss != 0) {
    camera.zoom = 1 - finalboss * 0.5;
    bg1.scale = 1 + finalboss * 0.15;
    bg1.y = 200 + finalboss * 50;
    nerd.scale = 0.5 + finalboss * 1.5;
    iwall1.scale = 2;
    iwall2.scale = 2;
    iwall3.scale = 2;
    iwall4.scale = 1 + finalboss * 1;
    iwall1.x = -290;
    iwall2.x = 690;
    iwall3.y = -150;
    iwall4.y = 440 + finalboss * 135;
    nerdclass = 5;
    if (finalboss != 1) {
      nerd.velocityX = 0;
      nerd.velocityY = 0;
    }
  } else if ((blobhp >= 1)) {
    
  } else {
    camera.zoom = 1;
  }
  if (fl == 1 && nerd1hp == nerd1maxhp) {
    if (keyWentDown("down") && player1.isTouching(bonealtar)) {
      bloodtower = 1;
      npcdmgmulti = 1.5;
      bonealtar.y = 2000;
    }
  } else {
    bonealtar.y = 2000;
  }
  if (finalboss != 1) {
    if (player1.x > 400) {
      player1.x = 400;
    }
    if (player1.x < 0) {
      player1.x = 0;
    }
    if (player1.y > 400) {
      player1.y = 400;
    }
    if (player1.y < 0) {
      player1.y = 0;
    }
  } else {
    if (player1.x > 600) {
      player1.x = 600;
    }
    if (player1.x < -200) {
      player1.x = -200;
    }
    if (player1.y > 500) {
      player1.y = 500;
    }
    if (player1.y < -200) {
      player1.y = -200;
    }
  }
  if (bloodtower == 1) {
    background(rgb(200, 0, 0));
    if (gameend == 0) {
      bg1.tint = "lightcoral";
    }
  } else {
    if (fl < 4) {
      background("lightsteelblue");
    } else if ((fl < 8)) {
      background("lightslategray");
    } else if ((fl < 14)) {
      background("slategray");
    } else {
      background(rgb(40, 40, 40));
    }
  }
  textAlign(CENTER, BASELINE);
  if (fl > 4) {
    clouds();
  }
  drawSprites();
  if (keyWentDown("0")) {
    shrinkUI = shrinkUI + 13;
  }
  if (shrinkUI > 13) {
    shrinkUI = 0;
  }
  textAlign(RIGHT, BASELINE);
  stroke("black");
  fill("yellow");
  strokeWeight(1 * (1 + finalboss));
  textSize(12 + finalboss * 12);
  if (shrinkUI == 0) {
    text("Coins: " + coins, 395 + finalboss * 195, 15 - finalboss * 184);
  }
  textAlign(LEFT, BASELINE);
  if ((fl == 1 && nerd1hp != nerd1maxhp || fl != 1) && gameend == 0) {
    if (floornpcs >= 1) {
      frame = frame + 1;
    }
    if (frame >= 30) {
      seconds = seconds + 1;
      frame = 0;
    }
    if (seconds >= 60) {
      minutes = minutes + 1;
      seconds = 0;
    }
  }
  fill("white");
  if (seconds < 10) {
    text("Time: " + (((minutes + ":0") + (seconds + ".")) + (Math.round(frame * 3.3) + "s")), 5 - 195 * finalboss, 15 - finalboss * 184);
  } else {
    text("Time: " + (((minutes + ":") + (seconds + ".")) + (Math.round(frame * 3.3) + "s")), 5 - 195 * finalboss, 15 - finalboss * 184);
  }
  textSize(20 * (1 + finalboss));
  textAlign(CENTER, BASELINE);
  if (shrinkUI == 0) {
    text("Floor " + fl, 200, 20 - finalboss * 180);
  }
  textSize(10 * (1 + finalboss));
  if (fl == 1 || keyDown("p")) {
    text("Information:\n\n- Use arrow keys to move\n\n- Press 0 to change UI\n\n- Press I to toggle attacks information\n\n- Press down to interact with portals and the merchant (Sabillon)", 200, 120);
  }
  if ((floornpcs >= 1 && fl == 2) && !keyDown("p")) {
    text("Hold P for instruction text to appear\n\nYou can regenerate up to 15% of your max health each floor", 200, 120);
  }
  stroke("gray");
  textSize(6.5 * (1 + finalboss));
  fill("silver");
  rect(10 - finalboss * 190, 385 + finalboss * 185, 100 * (1 + finalboss), 10 * (1 + finalboss));
  rect(115 - finalboss * 85, 385 + finalboss * 185, 100 * (1 + finalboss), 10 * (1 + finalboss));
  fill("red");
  rect(10 - finalboss * 190, 385 + finalboss * 185, (100 * (1 + finalboss)) * (player1hp / player1maxhp), 10 * (1 + finalboss));
  fill("blue");
  rect(115 - finalboss * 85, 385 + finalboss * 185, (100 * (1 + finalboss)) * (player1stamina / player1maxstamina), 10 * (1 + finalboss));
  fill("white");
  text(Math.round(player1hp) + (" / " + player1maxhp), 60 - finalboss * 140, 393 + finalboss * 191);
  text(Math.round(player1stamina) + (" / " + player1maxstamina), 165 - finalboss * 35, 393 + finalboss * 191);
  floors();
  regen();
  attackscd();
  re_tower();
  //Friction
  friction(nerd1, 1.2);
  friction(skeleton1, 0.8);
  friction(skeleton2, 0.8);
  friction(sabillon, 999);
  if (blob.scale == 0.5) {
    friction(blob, 0.6);
  } else {
    friction(blob, 10);
  }
  friction(rock1, 2);
  friction(chomper1, 1.5);
  friction(snowhead, 2);
  friction(sword1, 0.7);
  friction(emperor, 4);
  friction(princess1, 1);
  friction(storyteller, 1);
  friction(dragon1, 2);
  friction(inferno, 1.5);
  friction(socp1, 1);
  friction(cloud1, 1);
  friction(cloud2, 1);
  if (finalboss != 1) {
    friction(nerd, 1);
  } else {
    friction(nerd, 8);
  }
  friction(champ, 50);
  textSize(9 * (finalboss + 1));
  if (player1class == 0) {
    player1basehp = Math.round((300 + champion * 255) * (1 + dragonbuff * 0.2));
    player1basestamina = 140;
    friction(player1, 2 + champion * 3);
    brawler();
  } else if ((player1class == 1)) {
    player1basehp = Math.round(220 * (1 + dragonbuff * 0.2));
    player1basestamina = 180;
    friction(player1, 1.25);
    shadow();
  } else if ((player1class == 2)) {
    player1basehp = Math.round(160 * (1 + dragonbuff * 0.2));
    player1basestamina = 340;
    friction(player1, 1);
    magic();
  } else if ((player1class == 3)) {
    player1basehp = Math.round(240 * (1 + dragonbuff * 0.2));
    player1basestamina = 240;
    friction(player1, 1.5);
    beast();
  } else if ((player1class == 4)) {
    player1basehp = Math.round(180 * (1 + dragonbuff * 0.2));
    player1basestamina = 600;
    friction(player1, 1.25);
    draconic();
  } else if ((player1class == 5)) {
    player1basehp = Math.round(200 * (1 + dragonbuff * 0.2));
    player1basestamina = 200;
    friction(player1, 1.15);
    blades();
  } else if ((player1class == 6)) {
    player1basehp = Math.round(67 * (1 + dragonbuff * 0.2));
    player1basestamina = 67;
    friction(player1, 1.15);
    willis();
  } else if (player1class == 7) {
    player1basehp = Math.round(260 * (1 + dragonbuff * 0.2));
    player1basestamina = 666;
    friction(player1, 4);
    demon();
  }
  controls();
  if (revive >= 1) {
    halo.x = player1.x;
    halo.y = player1.y - 30;
    if (player1hp <= 0) {
      revive = 2;
    }
    if (revive == 2) {
      revivet = revivet + 1;
      player1hp = revivet;
      player1stunt = 2;
      player1.setAnimation("base");
      player1.velocityY = 0;
      player1.y = player1.y - 2;
      if (player1class == 4) {
        blessedt = 900;
      }
    }
    if (revivet >= 100) {
      halo.x = 1000;
      revive = 0;
      revivet = 0;
    }
  }
  if (player1hp <= 0) {
    drawSprites();
    textAlign(LEFT, BASELINE);
    camera.zoom = 1;
    finalboss = 0;
    if (seconds < 10) {
      text("Time: " + (((minutes + ":0") + (seconds + ".")) + (Math.round(frame * 3.3) + "s")), 5, 15);
    } else {
      text("Time: " + (((minutes + ":") + (seconds + ".")) + (Math.round(frame * 3.3) + "s")), 5, 15);
    }
    text("Floor " + fl, 5, 30);
    bg1.setAnimation("lose");
    bg1.depth = 99999;
    gameend = -1;
    player1hp = -999;
  }
  if (fl == 31) {
    drawSprites();
    textAlign(LEFT, BASELINE);
    camera.zoom = 1;
    finalboss = 0;
    if (seconds < 10) {
      text("Time: " + (((minutes + ":0") + (seconds + ".")) + (Math.round(frame * 3.3) + "s")), 5, 15);
    } else {
      text("Time: " + (((minutes + ":") + (seconds + ".")) + (Math.round(frame * 3.3) + "s")), 5, 15);
    }
    bg1.scale = 0.5;
    iwall4.scale = 0.5;
    bg1.y = 200;
    iwall4.y = 200;
    iwall4.x = 200;
    if (gameendt > 0) {
      gameendt = gameendt - 1;
    }
    bg1.alpha = (120 - gameendt) / 120;
    iwall4.setAnimation("end");
    bg1.setAnimation("end");
    if (bloodtower == 1) {
      bg1.setFrame(1);
    } else {
      bg1.setFrame(0);
    }
    bg1.tint = "white";
    iwall4.tint = "black";
    iwall4.depth = 99998;
    bg1.depth = 99999;
    gameend = -1;
  } else {
    if ((keyDown("m") && keyDown("o")) && (keyDown("d") && keyWentDown("s"))) {
      modon = modon + 1;
    }
    if (modon > 1) {
      modon = 0;
    }
    if (modon == 1) {
      modifiers();
    }
  }
}
function brawler() {
  fill("white");
  strokeWeight(0.5 + finalboss * 0.5);
  if (champion != 1 && (attack4t >= 1 && attack4t <= 210)) {
    maxbaseattackt = 18 + champion * 42;
    maxattack1t = 60;
    maxattack2t = 45;
    maxattack3t = 75;
  } else {
    maxbaseattackt = 33 + champion * 27;
    maxattack1t = 105 + champion * 15;
    maxattack2t = 75 + champion * 45;
    maxattack3t = 141 + champion * 69;
  }
  if (champion == 1) {
    maxattack4t = 90;
  } else {
    maxattack4t = 450;
  }
  maxultt = 90;
  if (player1attackt >= 1) {
    player1attackt = player1attackt + 1;
  }
  if (player1attackt >= maxplayer1attackt) {
    player1attackt = 0;
  }
  //Base attack
  if (attacks >= 1) {
    if (info == 0) {
      text("Punch [A]", 352 + finalboss * 155, 392 + finalboss * 190);
    }
    if (((keyDown("a") && baseattackt == 0) && player1stamina >= 12 + champion * 28) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - (12 + champion * 28);
      hitnum = 1 + champion * -1;
      player1combot = 1;
      weapon1.setAnimation("punch");
      if (attack4t >= 1 && attack4t <= 30) {
        weapon1.scale = 0.45 + champion * 1.45;
      } else {
        weapon1.scale = 0.45 + champion * 0.5;
      }
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      baseattackt = 1;
      maxplayer1attackt = 15 + champion * 17;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon1.y = player1.y + randomNumber(-10, 10);
      if (champion == 1) {
        if (attack4t >= 1 && attack4t <= 30) {
          player1attacksp = 75;
        } else {
          player1attacksp = 60;
        }
      } else {
        player1attacksp = 21;
      }
    }
    if (baseattackt >= 1 && baseattackt <= 14) {
      if (champion == 1) {
        weapon1.x = player1.x + weapon1dir * (baseattackt * -1);
      }
    }
    if (baseattackt >= 1 && baseattackt <= 19) {
      if (champion == 1) {
        weapon1.y = player1.y;
        if (randomNumber(0, 1) == 1) {
          weapon1.tint = "red";
        } else {
          weapon1.tint = "yellow";
        }
      }
    }
    if (baseattackt >= 1 + champion * 14 && baseattackt <= (5 + champion * 14)) {
      if (champion == 1) {
        weapon1.x = player1.x + weapon1dir * ((baseattackt - 14) * 5);
        if (baseattackt == 19) {
          hitnum = 20 * champion;
        }
      } else {
        weapon1.x = player1.x + weapon1dir * (baseattackt * 5);
      }
      attack_all(weapon1, player1attacksp * dmmulti, 3.25 + champion * (player1attacksp * 0.12), weapon1dir, 0, 10);
      if (hitnum != 20) {
        weapon1.rotation = 1;
      }
    }
    if (weapon1.rotation == 1 && (baseattackt == 20 && champion == 1)) {
      weapon2.rotation = 180 + 90 * weapon1dir;
      weapon2.x = weapon1.x + weapon1dir * (35 * weapon1.scale);
      weapon2.y = weapon1.y;
      weapon2.scale = 0.2 * weapon1.scale;
      weapon2.setAnimation("aydenboom");
      weapon2.setFrame(0);
      player1.velocityX = player1.velocityX - 5 * weapon1dir;
    }
    if (baseattackt == 6 + champion * 14) {
      weapon1.tint = "white";
      weapon1.x = 1000;
    }
    if (baseattackt == 11 + champion * 14) {
      player1combot = 0;
      weapon2.x = 1000;
    }
    if (baseattackt >= 1) {
      baseattackt = baseattackt + 1;
    }
    if (baseattackt >= maxbaseattackt) {
      baseattackt = 0;
    }
  }
  //Attack 1
  if (attacks >= 2) {
    if (info == 0) {
      text("2x Punch [S]", 352 + finalboss * 155, 372 + finalboss * 170);
    }
    if (((keyDown("s") && attack1t == 0) && player1stamina >= 24 + champion * 46) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - (24 + champion * 46);
      hitnum = 2;
      player1combot = 1;
      weapon1.setAnimation("punch");
      weapon1.scale = 0.45;
      if (champion == 1) {
        weapon2.setAnimation("aydenboom");
        weapon2.scale = 0.15;
      } else {
        weapon2.setAnimation("punch");
        weapon2.scale = 0.45;
        weapon2.mirrorX(weapon1dir);
        weapon1.y = player1.y + randomNumber(-10, 10);
        weapon2.y = player1.y + randomNumber(-10, 10);
        player1attacksp = 21;
      }
      weapon1dir = player1dir;
      weapon2dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      weapon2.mirrorX(weapon1dir);
      attack1t = 1;
      maxplayer1attackt = 21 + champion * 29;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon2.rotation = 0;
    }
    if (champion == 1) {
      if (attack1t >= 31 && attack1t <= 40) {
        if (randomNumber(0, 1) == 1) {
          weapon1.tint = "red";
        } else {
          weapon1.tint = "yellow";
        }
      }
      if (attack1t == 2 && (attack4t >= 1 && attack4t <= 30)) {
        attack1t = 15;
      }
    }
    if (attack1t >= 1 + champion * 14 && attack1t <= (5 + champion * 14) || champion == 1 && (attack1t >= 31 && attack1t <= 35)) {
      if (champion == 1) {
        weapon1.y = player1.y;
        if (attack1t == 19 || attack1t == 35) {
          hitnum = 20;
          if (attack1t == 35 && weapon1.isTouching(npcs)) {
            weapon1.rotation = 1;
            player1.velocityX = player1.velocityX - 5 * weapon1dir;
          }
        } else {
          weapon1.rotation = 0;
          hitnum = 0;
        }
        if (attack1t == 31) {
          weapon1.scale = 1.5;
        }
        if (attack1t <= 19) {
          player1attacksp = 25;
          weapon1.x = player1.x + weapon1dir * ((attack1t - 14) * 4);
        } else {
          player1attacksp = 75;
          weapon1.x = player1.x + weapon1dir * ((attack1t - 30) * 5);
        }
      } else {
        weapon1.x = player1.x + weapon1dir * (attack1t * 5);
      }
      attack_all(weapon1, player1attacksp * dmmulti, 2 + champion * (player1attacksp * 0.2), weapon1dir, 0, 11);
      if ((champion == 1 && attack1t == 19) && (attack4t >= 1 && attack4t <= 30)) {
        attack1t = 30;
      }
    }
    if (champion == 0) {
      if (attack1t >= 3 && attack1t <= 8) {
        weapon2.x = player1.x + weapon2dir * ((attack1t - 3) * 5);
        attack_all(weapon2, 21 * dmmulti, 2, weapon1dir, 0, 10);
      }
    }
    if (champion == 0) {
      if (attack1t == 6) {
        weapon1.x = 1000;
      }
      if (attack1t == 9) {
        weapon2.x = 1000;
      }
      if (attack1t == 15) {
        player1combot = 0;
      }
    } else {
      if (weapon1.rotation == 1 && (attack1t == 20 || attack1t == 40)) {
        weapon2.rotation = 180 + 90 * weapon1dir;
        weapon2.scale = attack1t * 0.01;
        weapon2.x = weapon1.x + weapon1dir * (100 * weapon2.scale);
        weapon2.y = weapon1.y;
        weapon2.setAnimation("aydenboom");
        weapon2.setFrame(0);
      }
      if (attack1t == 20) {
        weapon1.x = 1000;
      }
      if (attack1t == 25) {
        weapon2.x = 1000;
      }
      if (attack1t == 40) {
        weapon1.x = 1000;
      }
      if (attack1t == 45) {
        weapon2.x = 1000;
        weapon1.tint = "white";
        player1combot = 0;
      }
    }
    if (attack1t >= 1) {
      attack1t = attack1t + 1;
    }
    if (attack1t >= maxattack1t) {
      attack1t = 0;
    }
  }
  //Attack 2
  if (attacks >= 3) {
    if (info == 0) {
      if (champion == 1) {
        text("Ground slam [D]", 352 + finalboss * 155, 352 + finalboss * 150);
      } else {
        text("Uppercut [D]", 352 + finalboss * 155, 352 + finalboss * 150);
      }
    }
    if (((keyDown("d") && attack2t == 0) && player1stamina >= 15) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 15;
      player1combot = 1;
      if (champion == 1) {
        hitnum = 10;
        weapon1.setAnimation("aydenboom");
        weapon1.scale = 0.25;
        weapon2.scale = 0.69;
        weapon1.rotation = 0;
        weapon2.setAnimation("punch");
        weapon1dir = player1dir;
        weapon2.mirrorX(weapon1dir);
        if (weapon1dir == -1) {
          weapon2.rotation = 270;
        } else {
          weapon2.rotation = 90;
        }
        if (champion == 1 && (attack4t >= 1 && attack4t <= 30)) {
          weapon2.rotation = weapon2.rotation + 1;
          player1attacksp = 16;
        } else {
          player1attacksp = 32;
        }
      } else {
        player1attacksp = 32;
        hitnum = 5;
        weapon1.setAnimation("punch");
        weapon1.scale = 0.69;
        weapon1dir = player1dir;
        weapon1.mirrorX(weapon1dir);
        if (weapon1dir == -1) {
          weapon1.rotation = 90;
        } else {
          weapon1.rotation = 270;
        }
      }
      attack2t = 1;
      maxplayer1attackt = 16;
      player1attackt = 1;
    }
    if (champion == 1 && (attack2t >= 1 && attack2t <= 10)) {
      if (randomNumber(0, 1) == 1) {
        weapon2.tint = "red";
      } else {
        weapon2.tint = "yellow";
      }
    }
    if (attack2t >= 1 && attack2t <= 5) {
      if (champion == 1) {
        weapon2.x = player1.x + weapon1dir * 22;
        weapon2.y = (player1.y - 30) + attack2t * 8;
      } else {
        weapon1.x = player1.x + weapon1dir * 22;
        weapon1.y = (player1.y + 7) + attack2t * -4;
      }
    }
    if (attack2t == 5) {
      if (champion == 1) {
        weapon1.setFrame(0);
        if (weapon2.isTouching(iwall4)) {
          weapon1.x = weapon2.x;
          weapon1.y = weapon2.y + (48 - weapon2.scale * 70);
        }
      }
      attack_all(weapon1, player1attacksp * dmmulti, 1, weapon1dir, -10, 10);
    }
    if (attack2t == 9) {
      if (weapon2.rotation == 91 || weapon2.rotation == 271) {
        attack2t = 1;
        weapon2.rotation = weapon2.rotation - 1;
        weapon1.scale = 0.5;
        weapon2.scale = 1;
        player1attacksp = 32;
      }
    }
    if (attack2t == 10) {
      weapon1.x = 1000;
      weapon2.tint = "white";
      weapon2.x = 1000;
    }
    if (attack2t == 11) {
      player1combot = 0;
    }
    if (attack2t >= 1) {
      attack2t = attack2t + 1;
    }
    if (attack2t >= maxattack2t) {
      attack2t = 0;
    }
  }
  //Attack 3
  if (attacks >= 4) {
    if (info == 0) {
      text("Barrage [W]", 352 + finalboss * 155, 332 + finalboss * 130);
    }
    if (((keyDown("w") && attack3t == 0) && player1stamina >= 42 + champion * 26) && (player1attackt == 0 && player1stun == 0)) {
      player1combot = 1;
      weapon1.setAnimation("punch");
      weapon1.scale = 0.45;
      attack3t = 1;
      maxplayer1attackt = 40;
      player1attackt = 1;
      if (champion == 1) {
        weapon2.setAnimation("punch");
        weapon2.scale = 0.45;
        weapon2.y = player1.y + randomNumber(-10, 10);
        weapon2.rotation = 0;
        player1attacksp = 0.7;
      } else {
        player1attacksp = 1.2;
      }
      weapon1.y = player1.y + randomNumber(-10, 10);
      weapon1.rotation = 0;
    }
    if (attack3t >= 1 && attack3t <= 30) {
      weapon1.mirrorX(weapon1dir);
      weapon1dir = player1dir;
      if (champion == 1) {
        weapon2.mirrorX(weapon1dir);
        if ((attack3t + 2) % 4 == 1) {
          hitnum = 1;
          weapon2.y = player1.y + randomNumber(-2, 18);
        }
        if ((attack3t + 2) % 4 >= 1 && ((attack3t + 2) % 4) <= 4) {
          if (champion == 1 && (attack4t >= 1 && attack4t <= 30)) {
            weapon2.x = player1.x + weapon1dir * (((attack3t + 2) % 4) * 24);
            weapon2.scale = 0.7;
          } else {
            weapon2.x = player1.x + weapon1dir * (((attack3t + 2) % 4) * 7);
            weapon2.scale = 0.45;
          }
          player1stamina = player1stamina - 1;
          attack_all(weapon2, 5, 1.2, weapon1dir, 0, 11);
        }
      } else {
        if (player1stun == 1) {
          attack3t = 30;
        }
      }
      if (attack3t % 4 == 1) {
        hitnum = 1;
        if (champion == 1) {
          weapon1.y = player1.y + randomNumber(-18, 2);
        } else {
          weapon1.y = player1.y + randomNumber(-15, 15);
        }
      }
      if (attack3t % 4 >= 1 && (attack3t % 4) <= 3) {
        if (champion == 1 && (attack4t >= 1 && attack4t <= 30)) {
          weapon1.x = player1.x + weapon1dir * ((attack3t % 4) * 24);
          weapon1.scale = 0.7;
        } else {
          weapon1.x = player1.x + weapon1dir * ((attack3t % 4) * 8);
          weapon1.scale = 0.45;
        }
        player1stamina = player1stamina - 2;
        attack_all(weapon1, 10, player1attacksp, weapon1dir, 0, 11);
      }
    }
    if (attack3t == 30) {
      weapon1.x = 1000;
      weapon2.x = 1000;
    }
    if (attack3t == 35) {
      player1combot = 0;
    }
    if (attack3t >= 1) {
      attack3t = attack3t + 1;
    }
    if (attack3t >= maxattack3t) {
      attack3t = 0;
    }
  }
  //Attack 4
  if (attacks >= 5) {
    if (info == 0) {
      if (champion == 1) {
        text("Overkill [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
      } else {
        text("Berserk [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
      }
    }
    if ((keyDown("q") && attack4t == 0) && (player1attackt == 0 && player1stun == 0)) {
      attack4t = 1;
      maxplayer1attackt = 1;
      player1attackt = 1;
    }
    if (attack4t == 1) {
      player1combot = 0;
    }
    if (champion == 1) {
      if (attack4t >= 1 && attack4t <= 30) {
        if (randomNumber(0, 1) == 1) {
          player1.tint = "red";
        } else {
          player1.tint = "yellow";
        }
      }
      if (attack4t == 31) {
        player1.tint = "white";
      }
    } else {
      if (attack4t >= 1 && attack4t <= 210) {
        player1.tint = "red";
        if (attack4t % 3 == 0 && player1stamina < player1maxstamina) {
          player1stamina = player1stamina + 1.5;
        }
      }
      if (attack4t == 211) {
        player1.tint = "white";
      }
    }
    if (attack4t >= 1) {
      attack4t = attack4t + 1;
    }
    if (attack4t >= maxattack4t) {
      attack4t = 0;
    }
  }
  //Ultimate
  if (ultimate == 1) {
    if (info == 0 && ultcharge >= 1000) {
      textSize(8 + finalboss * 8);
      if (champion == 1) {
        text("- Aura fr [E] -", 115 + finalboss * -90, 378 + finalboss * 170);
      } else {
        text("- Annihilate [E] -", 115 + finalboss * -90, 378 + finalboss * 170);
      }
    }
    if (((keyDown("e") && ultt == 0) && ultcharge >= 1000) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 2000;
      if (champion == 1) {
        weapon1.setAnimation("reaper");
        weapon1.scale = 0.5;
        maxplayer1attackt = 10;
        weapon1.alpha = 0;
      } else {
        weapon1.setAnimation("punch");
        weapon2.setAnimation("boom");
        weapon1.scale = 3;
        weapon2.scale = 1;
        weapon1dir = player1dir;
        weapon1.mirrorX(weapon1dir);
        if (weapon1dir == 1) {
          weapon1.rotation = 90;
        } else {
          weapon1.rotation = 270;
        }
        weapon2.rotation = 0;
        maxplayer1attackt = 76;
      }
      ultt = 1;
      player1attackt = 1;
    }
    if (champion == 1) {
      if (ultt >= 1 && ultt <= 5) {
        weapon1.x = player1.x;
        weapon1.y = player1.y;
        fill("white");
        ellipse(player1.x, player1.y, 400 - (80 * ultt), 400 - (80 * ultt));
        attack_all(weapon1, 8, 0.01, 0, 0.04, 11);
      }
      if (ultt == 6) {
        ultcharge = 0;
        weapon1.x = 1000;
        weapon1.alpha = 1;
      }
    } else {
      if (ultt == 1) {
        weapon1.x = player1.x;
        weapon1.y = 140;
      }
      if (ultt >= 1 && ultt <= 20) {
        weapon1.y = weapon1.y + 8;
        attack_all(weapon1, 4, 0, weapon1dir, 3, 2);
      }
      if (ultt == 21) {
        weapon2.alpha = 0.5;
        weapon2.setFrame(1);
        weapon2.x = weapon1.x;
      }
      if (ultt >= 21 && ultt <= 23) {
        weapon2.y = 200;
        attack_all(weapon2, 30, 0, weapon1dir, -5, 20);
      }
      if (ultt == 25) {
        weapon1.x = 1000;
        weapon1.y = 200;
        weapon2.x = 1000;
        weapon2.alpha = 1;
        weapon1.rotation = 0;
        weapon1.mirrorX(weapon1dir);
      }
      if (ultt == 35) {
        weapon1.x = 200 - 200 * weapon1dir;
      }
      if (ultt >= 36 && ultt <= 69) {
        if (ultt >= 50) {
          weapon1.collide(iwalls);
        }
        weapon1.x = weapon1.x + (ultt * 0.35) * weapon1dir;
        attack_all(weapon1, 4, 2, weapon1dir, 0, 2);
      }
      if (ultt == 70) {
        ultcharge = 0;
        weapon1.x = 1000;
      }
    }
    if (ultt >= 1) {
      ultt = ultt + 1;
    }
    if (ultt >= maxultt) {
      ultt = 0;
    }
  }
}
function shadow() {
  fill("white");
  strokeWeight(0.5);
  maxbaseattackt = 9;
  if (attack2t >= 1 && attack2t <= 90) {
    maxattack1t = 15;
  } else {
    maxattack1t = 60;
  }
  maxattack2t = 180;
  maxattack3t = 180;
  maxattack4t = 540;
  maxultt = 50;
  if (player1attackt >= 1) {
    player1attackt = player1attackt + 1;
  }
  if (player1attackt >= maxplayer1attackt) {
    player1attackt = 0;
  }
  //Base attack
  if (attacks >= 1) {
    if (info == 0) {
      text("Shadow Spike [A]", 352 + finalboss * 155, 392 + finalboss * 190);
    }
    if (((keyDown("a") && baseattackt == 0) && player1stamina >= 12) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 11;
      hitnum = 1;
      player1combot = 1;
      weapon1.setAnimation("spike");
      weapon1.setFrame(0);
      weapon1.scale = 0.35;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      baseattackt = 1;
      maxplayer1attackt = 4;
      player1attackt = 1;
      weapon1.y = player1.y;
      weapon1.rotation = 0;
    }
    if (baseattackt == 2) {
      weapon1.x = player1.x + weapon1dir * 25;
      attack_all(weapon1, 15, 2.5, weapon1dir, 0, 1);
    }
    if (baseattackt == 3) {
      player1combot = 0;
    }
    if (baseattackt == 4) {
      weapon1.x = 1000;
    }
    if (baseattackt >= 1) {
      baseattackt = baseattackt + 1;
    }
    if (baseattackt >= maxbaseattackt) {
      baseattackt = 0;
    }
  }
  //Attack 1
  if (attacks >= 2) {
    if (info == 0) {
      text("Shadow shift [S]", 352 + finalboss * 155, 372 + finalboss * 170);
    }
    if (((keyDown("s") && attack1t == 0) && player1stamina >= 35) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 35;
      hitnum = 20;
      player1combot = 1;
      weapon1.setAnimation("shadowshift");
      weapon1.scale = 0.85;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack1t = 1;
      maxplayer1attackt = 6;
      player1attackt = 1;
      weapon1.y = player1.y;
      weapon1.rotation = 0;
      if (attack2t >= 1 && attack2t <= 90) {
        player1attacksp = 20;
      } else {
        player1attacksp = 30;
      }
    }
    if (attack1t == 2) {
      weapon1.x = player1.x + weapon1dir * (attack1t * 25);
      player1.x = player1.x + weapon1dir * 100;
      attack_all(weapon1, player1attacksp, 2, weapon1dir, 0, 15);
    }
    if (attack1t == 4) {
      weapon1.x = 1000;
    }
    if (attack1t == 5) {
      player1combot = 0;
    }
    if (attack1t >= 1) {
      attack1t = attack1t + 1;
    }
    if (attack1t >= maxattack1t) {
      attack1t = 0;
    }
  }
  //Attack 2
  if (attacks >= 3) {
    if (info == 0) {
      text("Shadow Cloak [D]", 352 + finalboss * 155, 352 + finalboss * 150);
    }
    if ((keyDown("d") && attack2t == 0) && (player1attackt == 0 && player1stun == 0)) {
      player1combot = 1;
      weapon1.setAnimation("spike");
      weapon1.setFrame(0);
      weapon1.scale = 0.5;
      attack2t = 1;
      maxplayer1attackt = 16;
      player1attackt = 1;
    }
    if (attack2t >= 1 && attack2t <= 90) {
      if (player1attackt == 0) {
        if (player1stamina < player1maxstamina) {
          player1stamina = player1stamina + 1;
        }
        if (player1stamina > player1maxstamina) {
          player1stamina = player1maxstamina;
        }
      }
    }
    if (attack2t == 3) {
      hitnum = 1;
      weapon1dir = -1;
      weapon1.mirrorX(weapon1dir);
      weapon1.x = player1.x + weapon1dir * 25;
      weapon1.y = player1.y;
      attack_all(weapon1, 15, 3, weapon1dir, 0, 2);
    }
    if (attack2t == 4) {
      hitnum = 1;
      weapon1dir = 1;
      weapon1.mirrorX(weapon1dir);
      weapon1.x = player1.x + weapon1dir * 25;
      attack_all(weapon1, 15, 3, weapon1dir, 0, 2);
    }
    if (attack2t == 5) {
      weapon1.x = 1000;
    }
    if (attack2t == 11) {
      player1combot = 0;
    }
    if (attack2t >= 1) {
      attack2t = attack2t + 1;
    }
    if (attack2t >= maxattack2t) {
      attack2t = 0;
    }
  }
  //Attack 3
  if (attacks >= 4) {
    if (info == 0) {
      text("Giant Spike [W]", 352 + finalboss * 155, 332 + finalboss * 130);
    }
    if (((keyDown("w") && attack3t == 0) && player1stamina >= 70) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 70;
      hitnum = 20;
      player1combot = 1;
      weapon1.setAnimation("spike");
      weapon1.setFrame(0);
      weapon1.scale = 1.15;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack3t = 1;
      maxplayer1attackt = 6;
      player1attackt = 1;
      weapon1.y = player1.y - 5;
      weapon1.rotation = 0;
    }
    if (attack3t == 2) {
      weapon1.x = player1.x + weapon1dir * 65;
      attack_all(weapon1, 55, 6, weapon1dir, 0, 5);
    }
    if (attack3t == 3) {
      player1combot = 0;
    }
    if (attack3t == 4) {
      weapon1.x = 1000;
    }
    if (attack3t >= 1) {
      attack3t = attack3t + 1;
    }
    if (attack3t >= maxattack3t) {
      attack3t = 0;
    }
  }
  //Attack 4
  if (attacks >= 5) {
    if (info == 0) {
      text("Guillotine [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
    }
    if (((keyDown("q") && attack4t == 0) && player1stamina >= 120) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 120;
      hitnum = 3000;
      player1combot = 1;
      weapon1.setAnimation("shadowblade");
      weapon1.setFrame(0);
      weapon1.scale = 1.1;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack4t = 1;
      maxplayer1attackt = 30;
      player1attackt = 1;
      weapon1.y = player1.y - 250;
      weapon1.rotation = 0;
      weapon1.x = player1.x + weapon1dir * 60;
    }
    if (attack4t >= 2 && attack4t <= 20) {
      weapon1.y = weapon1.y + (5 + 3 * attack4t);
      attack_all(weapon1, 35, 0, weapon1dir, 10, 5);
    }
    if (attack4t == 21) {
      player1combot = 0;
    }
    if (attack4t == 22) {
      weapon1.x = 1000;
    }
    if (attack4t >= 1) {
      attack4t = attack4t + 1;
    }
    if (attack4t >= maxattack4t) {
      attack4t = 0;
    }
  }
  //Ultimate
  if (ultimate == 1) {
    if (info == 0 && ultcharge >= 1000) {
      textSize(8 + finalboss * 8);
      text("- Lacerate [E] -", 115 + finalboss * -90, 378 + finalboss * 180);
    }
    if (((keyDown("e") && ultt == 0) && ultcharge >= 1000) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 2000;
      weapon1.setAnimation("shadowslice");
      weapon1.scale = 0.6;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      ultt = 1;
      maxplayer1attackt = 26;
      player1attackt = 1;
    }
    if (ultt == 5) {
      weapon1.setFrame(0);
      weapon1.x = player1.x;
      weapon1.y = player1.y;
      weapon1.rotation = 45;
    }
    if (ultt == 10) {
      weapon1.setFrame(0);
      weapon1.rotation = 135;
    }
    if (ultt == 15) {
      weapon1.setFrame(0);
      weapon1.rotation = 0;
    }
    if ((ultt >= 5 && ultt <= 7 || ultt >= 10 && ultt <= 12) || ultt >= 15 && ultt <= 17) {
      attack_all(weapon1, 20, 0, weapon1dir, 0, 20);
    }
    if (ultt == 25) {
      weapon1.x = 1000;
      weapon1.y = 200;
    }
    if (ultt == 26) {
      ultcharge = 0;
    }
    if (ultt >= 1) {
      ultt = ultt + 1;
    }
    if (ultt >= maxultt) {
      ultt = 0;
    }
  }
}
function magic() {
  fill("white");
  strokeWeight(0.5);
  maxbaseattackt = 51;
  maxattack1t = 69;
  maxattack2t = 165;
  maxattack3t = 165;
  maxattack4t = 450;
  maxultt = 200;
  if (player1attackt >= 1) {
    player1attackt = player1attackt + 1;
  }
  if (player1attackt >= maxplayer1attackt) {
    player1attackt = 0;
  }
  //Base attack
  if (attacks >= 1) {
    if (info == 0) {
      text("Magic Bullet [A]", 352 + finalboss * 155, 392 + finalboss * 190);
    }
    if (((keyDown("a") && baseattackt == 0) && player1stamina >= 25) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 25;
      hitnum = 3000;
      player1combot = 1;
      weapon1.setAnimation("magicbullet");
      weapon1.setFrame(0);
      weapon1.scale = 0.4;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      baseattackt = 1;
      maxplayer1attackt = 18;
      player1attackt = 1;
      weapon1.y = player1.y + 2;
      weapon1.rotation = 0;
    }
    if (baseattackt == 2) {
      weapon1.x = player1.x;
    }
    if (baseattackt == 5) {
      player1combot = 0;
    }
    if (baseattackt >= 2 && baseattackt <= 16) {
      weapon1.x = weapon1.x + weapon1dir * (5 + baseattackt * 3);
      attack_all(weapon1, 8, 2, weapon1dir, 0, 20);
    }
    if (baseattackt == 18) {
      weapon1.x = 1000;
    }
    if (baseattackt >= 1) {
      baseattackt = baseattackt + 1;
    }
    if (baseattackt >= maxbaseattackt) {
      baseattackt = 0;
    }
  }
  //Attack 1
  if (attacks >= 2) {
    if (info == 0) {
      text("Fireball [S]", 352 + finalboss * 155, 372 + finalboss * 170);
    }
    if (((keyDown("s") && attack1t == 0) && player1stamina >= 50) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 50;
      hitnum = 30;
      player1combot = 1;
      weapon1.setAnimation("fireball");
      weapon1.scale = 0.55;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack1t = 1;
      maxplayer1attackt = 27;
      player1attackt = 1;
      weapon1.x = player1.x;
      weapon1.y = player1.y;
      weapon1.rotation = 0.5;
    }
    if ((attack1t >= 2 && attack1t <= 26) && weapon1.rotation == 0.5) {
      weapon1.x = weapon1.x + weapon1dir * 15;
      if (weapon1.isTouching(npcs)) {
        weapon1.setAnimation("fireballboom");
        weapon1.rotation = 1;
      }
    }
    if (weapon1.rotation == -1) {
      weapon1.x = 1000;
      weapon1.rotation = 0;
    }
    if (attack1t == 5) {
      player1combot = 0;
    }
    if (weapon1.rotation == 1) {
      weapon1.scale = 1.5;
      attack_all(weapon1, 36, 5, weapon1dir, 0, 1);
      weapon1.rotation = -1;
    }
    if (attack1t == 27) {
      weapon1.x = 1000;
    }
    if (attack1t >= 1) {
      attack1t = attack1t + 1;
    }
    if (attack1t >= maxattack1t) {
      attack1t = 0;
    }
  }
  //Attack 2
  if (attacks >= 3) {
    if (info == 0) {
      text("Magic rifle [D]", 352 + finalboss * 155, 352 + finalboss * 150);
    }
    if (((keyDown("d") && attack2t == 0) && player1stamina >= 78) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("magicbullet");
      weapon1.scale = 0.26;
      weapon2.setAnimation("magicbullet");
      weapon2.scale = 0.26;
      weapon1.rotation = 0;
      weapon2.rotation = 0;
      attack2t = 1;
      maxplayer1attackt = 75;
      player1attackt = 1;
    }
    if (attack2t >= 2 && attack2t <= 61) {
      player1stamina = player1stamina - 1.3;
      if (player1stun == 1) {
        attack3t = 61;
      }
      if (attack2t % 7 == 1) {
        weapon1dir = player1dir;
        weapon1.x = player1.x + weapon1dir * 10;
        weapon1.y = player1.y + randomNumber(-15, 15);
      }
      if (attack2t % 7 >= 1 && (attack2t % 7) <= 6) {
        weapon1.x = weapon1.x + weapon1dir * ((attack2t % 7) * 9);
        attack_all(weapon1, 4, 1, weapon1dir, 0, 11);
      }
      if ((attack2t + 3) % 7 == 1) {
        weapon2dir = player1dir;
        weapon2.x = player1.x + weapon2dir * 10;
        weapon2.y = player1.y + randomNumber(-15, 15);
      }
      if ((attack2t + 3) % 7 >= 1 && ((attack2t + 3) % 7) <= 6) {
        weapon2.x = weapon2.x + weapon2dir * (((attack2t + 3) % 7) * 9);
        attack_all(weapon2, 4, 1, weapon2dir, 0, 11);
      }
    }
    if (attack2t == 62) {
      weapon1.x = 1000;
      weapon2.x = 1000;
    }
    if (attack2t == 63) {
      player1combot = 0;
    }
    if (attack2t >= 1) {
      attack2t = attack2t + 1;
    }
    if (attack2t >= maxattack2t) {
      attack2t = 0;
    }
  }
  //Attack 3
  if (attacks >= 4) {
    if (info == 0) {
      text("Fire Wave [W]", 352 + finalboss * 155, 332 + finalboss * 130);
    }
    if (((keyDown("w") && attack3t == 0) && player1stamina >= 100) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("fireballboom");
      weapon1.setFrame(0);
      weapon1.scale = 0.8;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack3t = 1;
      maxplayer1attackt = 30;
      player1attackt = 1;
      weapon1.y = player1.y;
      weapon1.rotation = 0;
    }
    if (attack3t >= 2 && attack3t <= 22) {
      if (attack3t % 4 == 0) {
        player1stamina = player1stamina - 20;
        weapon1.x = player1.x + weapon1dir * ((attack3t - 1.5) * 16);
        weapon1.scale = weapon1.scale + 0.4;
        attack_all(weapon1, 30, 0, weapon1dir, -5, 5);
      }
    }
    if (attack3t == 23) {
      weapon1.x = 1000;
    }
    if (attack3t >= 1) {
      attack3t = attack3t + 1;
    }
    if (attack3t >= maxattack3t) {
      attack3t = 0;
    }
  }
  //Attack 4
  if (attacks >= 5) {
    if (sabillonclick == 69) {
      text("Sabillon beam [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
    } else {
      text("Shadow beam [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
    }
    if (sabillonclick == 69) {
      if (((keyDown("q") && attack4t == 0) && player1stamina >= 240) && (player1attackt == 0 && player1stun == 0)) {
        hitnum = 3000;
        weapon1.setAnimation("sabilloncharge");
        weapon1.setFrame(0);
        weapon1.scale = 3;
        attack4t = 1;
        maxplayer1attackt = 181;
        player1attackt = 1;
        weapon1.rotation = 0;
      }
      if (attack4t >= 10 && attack4t <= 60) {
        weapon1.setFrame(Math.round((attack4t - 10) * 0.3));
        weapon1.y = player1.y;
        weapon1.x = player1.x + weapon1dir * 10;
        weapon1dir = player1dir;
        weapon1.mirrorX(weapon1dir);
      }
      if (attack4t >= 61 && attack4t <= 180) {
        weapon1dir = player1dir;
        weapon1.mirrorX(weapon1dir);
        weapon1.setAnimation("sabillonlaser");
        weapon1.setCollider("rectangle", weapon1dir * 80, 0, 160, 50);
        player1stamina = player1stamina - 2;
        weapon1.y = player1.y;
        weapon1.x = player1.x + weapon1dir * 10;
        attack_all(weapon1, 3, 2.2, weapon1dir, 0, 1);
      }
      if (attack4t == 181) {
        weapon1.x = 1500;
        weapon1.setCollider("rectangle");
      }
      if (attack4t >= 1) {
        attack4t = attack4t + 1;
      }
      if (attack4t >= maxattack4t) {
        attack4t = 0;
      }
    } else {
      if (((keyDown("q") && attack4t == 0) && player1stamina >= 165) && (player1attackt == 0 && player1stun == 0)) {
        hitnum = 3000;
        weapon1.setAnimation("shadowshift");
        weapon1.setFrame(0);
        weapon1.scale = 3.25;
        weapon1dir = player1dir;
        weapon1.mirrorX(weapon1dir);
        attack4t = 1;
        maxplayer1attackt = 40;
        player1attackt = 1;
        weapon1.rotation = 0;
      }
      if (attack4t >= 2 && attack4t <= 31) {
        player1stamina = player1stamina - 5.5;
        weapon1.y = player1.y;
        weapon1.x = player1.x + weapon1dir * 195;
        attack_all(weapon1, 5, 2.2, weapon1dir, 0, 5);
        player1.velocityX = player1.velocityX - 0.5 * weapon1dir;
      }
      if (attack4t == 32) {
        weapon1.x = 1500;
      }
      if (attack4t >= 1) {
        attack4t = attack4t + 1;
      }
      if (attack4t >= maxattack4t) {
        attack4t = 0;
      }
    }
  }
  //Ultimate
  if (ultimate == 1) {
    if (info == 0 && ultcharge >= 1000) {
      textSize(8 + finalboss * 8);
      text("- Void Ascension [E] -", 115 + finalboss * -90, 378 + finalboss * 170);
    }
    if (((keyDown("e") && ultt == 0) && ultcharge >= 1000) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 4000;
      weapon1.setAnimation("darkcircle");
      weapon2.setAnimation("iwall1");
      weapon1.scale = 0.1;
      weapon2.scale = 4;
      ultt = 1;
      maxplayer1attackt = 199;
      player1attackt = 1;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      weapon1.x = player1.x;
      weapon1.y = player1.y;
      weapon1.rotation = 0;
    }
    if (ultt >= 1 && weapon1.rotation == 0) {
      weapon1.x = weapon1.x + (0.5 * ultt) * weapon1dir;
      if (weapon1.isTouching(npcs)) {
        ultt = 50;
        weapon1.rotation = 0.1;
        weapon1.y = weapon1.y - 30;
      }
    }
    if (ultt == 50 && weapon1.rotation == 0) {
      ultcharge = 750;
      ultt = 200;
      weapon1.x = 1000;
    }
    if ((ultt >= 50 && ultt <= 110) && weapon1.rotation == 0.1) {
      weapon2.x = 200;
      weapon2.y = 200;
      weapon1.scale = randomNumber(140, 170) * 0.01;
      attack_all(weapon2, 2, 0.01, 0, 0.01, 30);
    }
    if (ultt >= 110 && ultt <= 130) {
      weapon2.x = 1000;
      weapon1.scale = weapon1.scale - 0.05;
      weapon1.y = weapon1.y + (weapon1.y / 400) * ((ultt % 20) * 0.5);
    }
    if ((ultt >= 130 && ultt <= 198) && weapon1.rotation == 0.1) {
      weapon1.setAnimation("voidopening");
      weapon1.y = 200 + finalboss * 80;
      weapon1.scale = 2;
      attack_all(weapon1, 4, 0, weapon1dir, -5, 5);
    }
    if (ultt == 199) {
      ultcharge = 0;
      weapon1.x = 1000;
    }
    if (ultt >= 1) {
      ultt = ultt + 1;
    }
    if (ultt >= maxultt) {
      ultt = 0;
    }
  }
}
function beast() {
  fill("white");
  strokeWeight(0.5);
  maxbaseattackt = 15;
  maxattack1t = 60;
  maxattack2t = 60;
  maxattack3t = 180;
  maxattack4t = 240;
  maxultt = 155;
  if (player1attackt >= 1) {
    player1attackt = player1attackt + 1;
  }
  if (player1attackt >= maxplayer1attackt) {
    player1attackt = 0;
  }
  //Base attack
  if (attacks >= 1) {
    if (info == 0) {
      text("Dark Claw [A]", 352 + finalboss * 155, 392 + finalboss * 190);
    }
    if (((keyDown("a") && baseattackt == 0) && player1stamina >= 20) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 20;
      hitnum = 7;
      player1combot = 1;
      weapon1.setAnimation("slash");
      weapon2.setAnimation("slash");
      weapon1dir = player1dir;
      weapon1.scale = 0.55;
      weapon2.scale = 0.4;
      weapon1.tint = "red";
      weapon2.tint = "red";
      weapon1.mirrorX(weapon1dir);
      weapon2.mirrorX(weapon1dir);
      baseattackt = 1;
      maxplayer1attackt = 9;
      player1attackt = 1;
      weapon1.y = player1.y - 8;
      weapon2.y = player1.y + 8;
      weapon1.rotation = 0;
      weapon2.rotation = 0;
      weapon1.setFrame(0);
      weapon2.setFrame(0);
    }
    if (baseattackt >= 1 && baseattackt <= 7) {
      if (!weapon1.isTouching(sabillon) && weapon1.isTouching(npcs)) {
        player1hp = player1hp + 0.3;
      }
      weapon1.x = player1.x + weapon1dir * 35;
      weapon2.x = player1.x + weapon1dir * 25;
      attack_all(weapon1, 4, 1, weapon1dir, -1, 1);
    }
    if (baseattackt == 7) {
      weapon1.x = 1000;
      weapon2.x = 1000;
    }
    if (baseattackt == 8) {
      player1combot = 0;
    }
    if (baseattackt >= 1) {
      baseattackt = baseattackt + 1;
    }
    if (baseattackt >= maxbaseattackt) {
      baseattackt = 0;
    }
  }
  //Attack 1
  if (attacks >= 2) {
    if (info == 0) {
      text("Quick Leap [S]", 352 + finalboss * 155, 372 + finalboss * 170);
    }
    if (((keyDown("s") && attack1t == 0) && player1stamina >= 45) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 45;
      hitnum = 100;
      player1combot = 1;
      weapon1.setAnimation("shadowslice");
      weapon1.scale = 0.25;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack1t = 1;
      maxplayer1attackt = 7;
      player1attackt = 1;
      weapon1.rotation = 360 - 45 * weapon1dir;
      weapon1.tint = "red";
      weapon1.setFrame(3);
      weapon1.x = player1.x + weapon1dir * (attack1t * 5);
      weapon1.y = player1.y;
    }
    if (attack1t >= 1 && attack1t <= 5) {
      player1.y = player1.y - 24;
      player1.x = player1.x + weapon1dir * 15;
      attack_all(weapon1, 4, 1.75, weapon1dir, -3, 11);
    }
    if (attack1t == 6) {
      weapon1.x = 1000;
    }
    if (attack1t == 7) {
      player1combot = 0;
    }
    if (attack1t >= 1) {
      attack1t = attack1t + 1;
    }
    if (attack1t >= maxattack1t) {
      attack1t = 0;
    }
  }
  //Attack 2
  if (attacks >= 3) {
    if (info == 0) {
      text("Death Slam [D]", 352 + finalboss * 155, 352 + finalboss * 150);
    }
    if (((keyDown("d") && attack2t == 0) && player1stamina >= 55) && (player1attackt == 0 && player1stun == 0)) {
      player1stamina = player1stamina - 55;
      player1combot = 1;
      weapon1.setAnimation("spike");
      weapon2.setAnimation("boom");
      weapon1.scale = 0.75;
      weapon2.scale = 0.25;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      weapon1.setFrame(0);
      weapon1.rotation = 360 - 270 * weapon1dir;
      weapon1.tint = "red";
      attack2t = 1;
      maxplayer1attackt = 25;
      player1attackt = 1;
      weapon1.tint = "red";
      weapon2.tint = "white";
      weapon2.rotation = 0;
      player1attacksp = 12.5;
    }
    if (attack2t >= 1 && attack2t <= 2) {
      player1.y = player1.y - 25;
    }
    if (attack2t >= 3 && attack2t <= 20) {
      if (attack2t >= 5) {
        weapon1.setFrame(3);
      }
      hitnum = 1;
      weapon1.x = player1.x;
      weapon1.y = player1.y + 75;
      player1.y = player1.y + 25;
      attack_all(weapon1, player1attacksp, 0, weapon1dir, 25, 10);
      if (weapon1.isTouching(iwall4) && attack2t < 20) {
        weapon2.setFrame(0);
        weapon2.x = player1.x;
        weapon2.y = 340;
        weapon2.alpha = 0.5;
        attack2t = 19;
        player1attacksp = 50;
      }
    }
    if (attack2t == 21) {
      weapon1.x = 1000;
    }
    if (attack2t == 25) {
      weapon2.x = 1000;
      weapon2.alpha = 1;
    }
    if (attack2t == 26) {
      player1combot = 0;
      player1attackt = 0;
      player1attacksp = 0;
    }
    if (attack2t >= 1) {
      attack2t = attack2t + 1;
    }
    if (attack2t >= maxattack2t) {
      attack2t = 0;
    }
  }
  //Attack 3
  if (attacks >= 4) {
    if (info == 0) {
      text("Dark Erupt [W]", 352 + finalboss * 155, 332 + finalboss * 130);
    }
    if (((keyDown("w") && attack3t == 0) && player1stamina >= 120) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 2000;
      player1combot = 1;
      weapon1.setAnimation("shadowslice");
      weapon1.setFrame(0);
      weapon2.setAnimation("shadowslice");
      weapon2.setFrame(0);
      weapon1.scale = 0.6;
      weapon2.scale = 0.6;
      weapon1dir = player1dir;
      attack3t = 1;
      maxplayer1attackt = 35;
      player1attackt = 1;
      weapon1.rotation = 270;
      weapon2.rotation = 90;
      weapon1.tint = "red";
      weapon2.tint = "red";
    }
    if (attack3t >= 1 && attack3t <= 30) {
      if (attack3t % 5 == 1) {
        weapon1.setFrame(2);
        weapon2.setFrame(2);
        player1stamina = player1stamina - 20;
        weapon1.x = player1.x + (attack3t * 3) * weapon1dir;
        weapon1.y = player1.y + 360;
        weapon2.x = player1.x + (attack3t * -3) * weapon1dir;
        weapon2.y = player1.y + 360;
      }
      weapon1.y = weapon1.y - 70;
      weapon2.y = weapon2.y - 70;
      attack_all(weapon1, 8, 0.75, weapon1dir, -1, 5);
      attack_all(weapon2, 8, -0.75, weapon1dir, -1, 5);
    }
    if (attack3t == 31) {
      player1combot = 0;
      weapon1.x = 1000;
      weapon2.x = 1000;
    }
    if (attack3t >= 1) {
      attack3t = attack3t + 1;
    }
    if (attack3t >= maxattack3t) {
      attack3t = 0;
    }
  }
  //Attack 4
  if (attacks >= 5) {
    if (info == 0) {
      text("Stun slash [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
    }
    if (((keyDown("q") && attack4t == 0) && player1stamina >= 110) && (player1attackt == 0 && player1stun == 0)) {
      player1combot = 1;
      hitnum = 3000;
      weapon1.setFrame(0);
      attack4t = 1;
      maxplayer1attackt = 37;
      player1attackt = 1;
      weapon1.tint = "red";
      weapon2dir = 0;
      weapon2.tint = player1.y;
    }
    if (attack4t >= 1 && attack4t <= 6) {
      player1attacksp = 5;
      player1stamina = player1stamina - 10;
      weapon1.setAnimation("lightning2");
      weapon1.scale = 0.6;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      weapon1.rotation = weapon1dir * 270;
      weapon1.x = player1.x + weapon1dir * 100;
      weapon1.y = player1.y + 2;
      weapon2dir = 1;
    }
    if (attack4t == 7) {
      weapon2dir = 0;
      weapon1.alpha = 0;
    }
    if (attack4t >= 17 && attack4t <= 36) {
      player1attacksp = 10;
      weapon1.alpha = 1;
      player1.y = -10000;
      player1.alpha = 0;
      if (attack4t == 17) {
        weapon1.rotation = 45;
      }
      if (attack4t == 17 || attack4t == 27) {
        player1stamina = player1stamina - 25;
        weapon1.setAnimation("shadowslice");
        weapon1.rotation = weapon1.rotation + 90;
        weapon1.scale = 0.35;
        weapon2dir = 0;
      } else {
        weapon2dir = 1;
      }
    }
    if (weapon2dir == 1 && (attack4t >= 1 && attack4t <= 36)) {
      attack_all(weapon1, player1attacksp, 0, weapon1dir, 0, 30);
    }
    if (attack4t == 36) {
      player1.y = weapon2.tint;
      player1.alpha = 1;
      weapon1.x = 1000;
      player1combot = 0;
      weapon2.tint = "white";
      player1attacksp = 0;
    }
    if (attack4t >= 1) {
      attack4t = attack4t + 1;
    }
    if (attack4t >= maxattack4t) {
      attack4t = 0;
    }
  }
  //Ultimate
  if (ultimate == 1) {
    if (info == 0 && ultcharge >= 1000) {
      textSize(8 + finalboss * 8);
      text("- Reap [E] -", 115 + finalboss * -90, 378 + finalboss * 170);
    }
    if (((keyDown("e") && ultt == 0) && ultcharge >= 1000) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 2000;
      weapon1.setAnimation("darkcircle");
      weapon2.setAnimation("iwall1");
      weapon1.scale = 1.75;
      weapon2.scale = 4;
      weapon1.mirrorX(1);
      weapon1.rotation = 0;
      weapon2.rotation = 0;
      weapon1.tint = "white";
      weapon2.tint = "white";
      ultt = 1;
      maxplayer1attackt = 155;
      player1attackt = 1;
    }
    if (ultt >= 1 && ultt <= 90) {
      weapon1.rotation = weapon1.rotation - (ultt - 0);
      weapon1.x = 200;
      weapon1.y = 200;
      weapon2.x = 200;
      weapon2.y = 200;
      attack_all(weapon2, 2, 0.01, 0, 0.01, 60);
    }
    if (ultt >= 130 && ultt <= 150) {
      weapon1.rotation = weapon1.rotation - (ultt - 130);
      if (ultt == 140) {
        attack_all(weapon2, 200, 0.5, weapon1dir, 3, 2);
      }
    }
    if (ultt == 90) {
      weapon2.x = 1000;
      weapon1.x = 1000;
    }
    if (ultt == 120) {
      weapon1.rotation = 270;
      weapon1.x = 200;
      weapon2.x = 200;
      weapon2.y = 100;
      weapon1.scale = 1;
      weapon2.scale = 0.4;
      weapon1.setAnimation("scythe");
      weapon2.setAnimation("reaper");
    }
    if (ultt == 151) {
      ultcharge = 0;
      weapon1.x = 1000;
      weapon2.x = 1000;
    }
    if (ultt >= 1) {
      ultt = ultt + 1;
    }
    if (ultt >= maxultt) {
      ultt = 0;
    }
  }
}
function draconic() {
  fill("white");
  strokeWeight(0.5);
  maxbaseattackt = 90;
  maxattack1t = 150;
  maxattack2t = 210;
  maxattack3t = 180;
  maxattack4t = 20;
  maxultt = 10;
  if (player1attackt >= 1) {
    player1attackt = player1attackt + 1;
  }
  if (player1attackt >= maxplayer1attackt) {
    player1attackt = 0;
  }
  //Base attack
  if (attacks >= 1) {
    if (info == 0) {
      text("Flame blast [A]", 352 + finalboss * 155, 392 + finalboss * 190);
    }
    if (((keyDown("a") && baseattackt == 0) && player1stamina >= 117) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("heatwave");
      weapon1dir = player1dir;
      weapon1.scale = 0.8;
      weapon1.mirrorX(weapon1dir);
      baseattackt = 1;
      maxplayer1attackt = 41;
      player1attackt = 1;
      weapon1.rotation = 0;
    }
    if (baseattackt >= 1 && baseattackt <= 39) {
      player1stamina = player1stamina - 3;
      weapon1.x = player1.x + weapon1dir * 90;
      weapon1.y = player1.y - 8;
      attack_all(weapon1, 4, 1, weapon1dir, 0, 1);
    }
    if (baseattackt == 40) {
      weapon1.x = 1000;
      weapon2.x = 1000;
    }
    if (baseattackt >= 1) {
      baseattackt = baseattackt + 1;
    }
    if (baseattackt >= maxbaseattackt) {
      baseattackt = 0;
    }
  }
  //Attack 1
  if (attacks >= 2) {
    if (info == 0) {
      text("Explosion [S]", 352 + finalboss * 155, 372 + finalboss * 170);
    }
    if (((keyDown("s") && attack1t == 0) && player1stamina >= 135) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      player1combot = 1;
      weapon1.setAnimation("fireballboom");
      weapon1.scale = 1;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack1t = 1;
      maxplayer1attackt = 13;
      player1attackt = 1;
    }
    if (attack1t >= 1 && attack1t <= 11) {
      if (attack1t % 3 == 0) {
        player1stamina = player1stamina - 45;
        weapon1.x = player1.x;
        weapon1.y = player1.y;
        weapon1.scale = weapon1.scale + 1;
        attack_all(weapon1, 32, -0.01, 0, -0.01, 20);
      }
      if (attack1t % 3 == 2) {
        weapon1.x = 1000;
      }
    }
    if (attack1t == 12) {
      weapon1.x = 1000;
    }
    if (attack1t == 13) {
      player1combot = 0;
    }
    if (attack1t >= 1) {
      attack1t = attack1t + 1;
    }
    if (attack1t >= maxattack1t) {
      attack1t = 0;
    }
  }
  //Attack 2
  if (attacks >= 3) {
    if (info == 0) {
      text("Rocket [D]", 352 + finalboss * 155, 352 + finalboss * 150);
    }
    if (((keyDown("d") && attack2t == 0) && player1stamina >= 75) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      player1combot = 1;
      weapon1.setAnimation("heatwave");
      weapon1.scale = 2;
      weapon1.mirrorX(-1);
      weapon1.rotation = 270;
      attack2t = 1;
      maxplayer1attackt = 53;
      player1attackt = 1;
    }
    if (attack2t >= 1 && attack2t <= 15) {
      player1stamina = player1stamina - 5;
      player1.velocityY = 0;
      weapon1.x = player1.x - 3;
      weapon1.y = player1.y + 220;
      player1.y = player1.y - 15;
      attack_all(weapon1, 10, 0, weapon1dir, 2, 1);
    }
    if (attack2t == 8) {
      weapon1.x = 1000;
    }
    if (attack2t == 16) {
      weapon1.x = 1000;
    }
    if (attack2t == 17) {
      player1combot = 0;
      player1attackt = 0;
    }
    if (attack2t >= 1) {
      attack2t = attack2t + 1;
    }
    if (attack2t >= maxattack2t) {
      attack2t = 0;
    }
  }
  //Attack 3
  if (attacks >= 4) {
    if (info == 0) {
      text("Fire missiles [W]", 352 + finalboss * 155, 332 + finalboss * 130);
    }
    if (((keyDown("w") && attack3t == 0) && player1stamina >= 200) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 2000;
      weapon1.setAnimation("fireball");
      weapon2.setAnimation("fireball");
      weapon1.scale = 0.6;
      weapon2.scale = 0.6;
      attack3t = 1;
      maxplayer1attackt = 61;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon2.rotation = 0;
      player1attacksp = 1.5;
    }
    if (attack3t >= 1 && attack3t <= 59) {
      if (weapon1.rotation == 1) {
        weapon1.rotation = 0;
        weapon1.x = 1000;
      }
      if (weapon2.rotation == 1) {
        weapon2.rotation = 0;
        weapon2.x = 1000;
      }
      if (attack3t % 10 == 0) {
        weapon1.setAnimation("fireball");
        hitnum = 100;
        player1stamina = player1stamina - 20;
        weapon1.y = player1.y + randomNumber(-15, 15);
        weapon1.x = player1.x + weapon1dir * 5;
        weapon1.scale = 0.45;
        weapon1dir = player1dir;
        weapon1.mirrorX(weapon1dir);
      }
      if (attack3t % 10 == 5 && attack3t < 55) {
        weapon2.setAnimation("fireball");
        hitnum = 100;
        player1stamina = player1stamina - 10;
        weapon2.y = player1.y + randomNumber(-15, 15);
        weapon2.x = player1.x + weapon1dir * 5;
        weapon2.scale = 0.45;
        weapon2dir = player1dir;
        weapon2.mirrorX(weapon2dir);
      }
      if (attack3t % 10 >= 1 && (attack3t % 10) <= 9) {
        if (weapon1.isTouching(npcs)) {
          weapon1.scale = 1;
          weapon1.rotation = 1;
          weapon1.setAnimation("fireballboom");
        }
        if (weapon1.x != 1000) {
          weapon1.x = weapon1.x + weapon1dir * 20;
          attack_all(weapon1, 20, player1attacksp, weapon1dir, 0, 11);
        }
        if (weapon2.isTouching(npcs)) {
          weapon2.scale = 1;
          weapon2.rotation = 1;
          weapon2.setAnimation("fireballboom");
        }
        if (weapon2.x != 1000) {
          weapon2.x = weapon2.x + weapon2dir * 20;
          attack_all(weapon2, 20, player1attacksp, weapon1dir, 0, 11);
        }
      }
    }
    if (attack3t == 60) {
      weapon1.x = 1000;
      weapon2.x = 1000;
      player1attacksp = 1;
    }
    if (attack3t >= 1) {
      attack3t = attack3t + 1;
    }
    if (attack3t >= maxattack3t) {
      attack3t = 0;
    }
  }
  //Attack 4
  if (attacks >= 5) {
    if (info == 0) {
      text("Heat ejector [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
    }
    if (((keyDown("q") && attack4t == 0) && player1stamina >= 60) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("heatwave");
      weapon1.scale = 0.6;
      weapon1dir = player1dir;
      player1combot = 1;
      attack4t = 1;
      maxplayer1attackt = 6;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon1.mirrorX(weapon1dir * -1);
    }
    if (attack4t >= 1 && attack4t <= 4) {
      player1stamina = player1stamina - 15;
      weapon1.x = player1.x + weapon1dir * -70;
      player1.velocityX = player1.velocityX + weapon1dir * 3;
      weapon1.y = player1.y + 2;
      attack_all(weapon1, 10, 0, weapon1dir, 0, 1);
    }
    if (attack4t == 3 || attack4t == 5) {
      weapon1.x = 1000;
    }
    if (attack4t == 5) {
      player1combot = 0;
    }
    if (attack4t >= 1) {
      attack4t = attack4t + 1;
    }
    if (attack4t >= maxattack4t) {
      attack4t = 0;
    }
  }
  //Ultimate
  if (ultimate == 1) {
    if (info == 0 && ultcharge >= 1000) {
      textSize(8 + finalboss * 8);
      text("- Summon Mother [E] -", 115 + finalboss * -90, 378 + finalboss * 170);
    }
    if ((((keyDown("e") && bgm1t == 0) && ultt == 0) && ultcharge >= 1000) && (player1attackt == 0 && player1stun == 0)) {
      ultt = 1;
      maxplayer1attackt = 5;
      player1attackt = 1;
    }
    if (ultt == 1) {
      bgm1t = 1;
      ultcharge = 0;
    }
    if (ultt >= 1) {
      ultt = ultt + 1;
    }
    if (ultt >= maxultt) {
      ultt = 0;
    }
  }
}
function blades() {
  fill("white");
  strokeWeight(0.5);
  maxbaseattackt = 30;
  maxattack1t = 90;
  maxattack2t = 150;
  maxattack3t = 180;
  maxattack4t = 210;
  maxultt = 140;
  if (player1attackt >= 1) {
    player1attackt = player1attackt + 1;
  }
  if (player1attackt >= maxplayer1attackt) {
    player1attackt = 0;
  }
  //Base attack
  if (attacks >= 1) {
    if (info == 0) {
      text("Blade dash [A]", 352 + finalboss * 155, 392 + finalboss * 190);
    }
    if (((keyDown("a") && baseattackt == 0) && player1stamina >= 24) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("light_blade");
      weapon1dir = player1dir;
      weapon1.scale = 0.6;
      weapon1.mirrorX(weapon1dir);
      baseattackt = 1;
      maxplayer1attackt = 10;
      player1attackt = 1;
      weapon1.rotation = 0;
    }
    if (baseattackt >= 1 && baseattackt <= 4) {
      player1stamina = player1stamina - 6;
      weapon1.x = player1.x + weapon1dir * 60;
      player1.x = player1.x + weapon1dir * 15;
      weapon1.y = player1.y - 2;
      attack_all(weapon1, 3, 2, weapon1dir, 0, 3);
    }
    if (baseattackt >= 5 && baseattackt <= 6) {
      player1stamina = player1stamina - 3;
      weapon1.x = player1.x + (baseattackt * 0.1) * (weapon1dir * 50);
      weapon1.y = player1.y - 2;
      attack_all(weapon1, 12, 4, weapon1dir, 0, 5);
    }
    if (baseattackt == 9) {
      weapon1.x = 1000;
      weapon2.x = 1000;
    }
    if (baseattackt >= 1) {
      baseattackt = baseattackt + 1;
    }
    if (baseattackt >= maxbaseattackt) {
      baseattackt = 0;
    }
  }
  //Attack 1
  if (attacks >= 2) {
    if (info == 0) {
      text("Pull shot [S]", 352 + finalboss * 155, 372 + finalboss * 170);
    }
    if (((keyDown("s") && attack1t == 0) && player1stamina >= 44) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 2;
      player1combot = 1;
      weapon1.setAnimation("light_blade");
      weapon1.scale = 0.7;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack1t = 1;
      weapon1.x = player1.x;
      weapon1.y = player1.y - 2;
      maxplayer1attackt = 13;
      player1attackt = 1;
    }
    if (attack1t >= 1 && attack1t <= 11) {
      player1stamina = player1stamina - 4;
      weapon1.x = weapon1.x + weapon1dir * 30;
      attack_all(weapon1, 28, -3, weapon1dir, 0, 20);
      if (weapon1.isTouching(npcs) && hitnum > 0) {
        attack1t = 10;
      }
    }
    if (attack1t == 12) {
      weapon1.x = 1000;
    }
    if (attack1t == 13) {
      player1combot = 0;
    }
    if (attack1t >= 1) {
      attack1t = attack1t + 1;
    }
    if (attack1t >= maxattack1t) {
      attack1t = 0;
    }
  }
  //Attack 2
  if (attacks >= 3) {
    if (info == 0) {
      text("Crash [D]", 352 + finalboss * 155, 352 + finalboss * 150);
    }
    if (((keyDown("d") && attack2t == 0) && player1stamina >= 60) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      player1combot = 1;
      player1stamina = player1stamina - 60;
      weapon1.setAnimation("light_blade");
      weapon2.setAnimation("boom");
      weapon1dir = player1dir;
      weapon1.scale = 1;
      weapon2.scale = 0.25;
      weapon1.mirrorX(weapon1dir * -1);
      weapon1.rotation = 30 * weapon1dir;
      weapon2.rotation = 0;
      attack2t = 1;
      maxplayer1attackt = 27;
      player1attackt = 1;
      weapon1.x = player1.x + weapon1dir * 150;
      weapon1.y = player1.y + 20;
    }
    if (attack2t >= 1 && attack2t <= 4) {
      weapon1.x = weapon1.x + weapon1dir * -50;
      weapon1.y = weapon1.y - 15;
      attack_all(weapon1, 12, 0, weapon1dir, -2, 10);
    }
    if (attack2t == 8) {
      weapon1.rotation = 150 * weapon1dir;
      weapon1.x = player1.x + weapon1dir * -50;
      weapon1.y = player1.y + 20;
    }
    if (attack2t >= 8 && attack2t <= 11) {
      weapon1.x = weapon1.x + weapon1dir * 50;
      weapon1.y = weapon1.y - 15;
      attack_all(weapon1, 12, 0, weapon1dir, -2, 10);
    }
    if (attack2t == 15) {
      weapon1.scale = 3;
      weapon1.rotation = 270 * weapon1dir;
      weapon1.x = player1.x + weapon1dir * 80;
      weapon1.y = player1.y - 150;
    }
    if (attack2t >= 15 && attack2t <= 21) {
      weapon1.y = weapon1.y + 20;
      attack_all(weapon1, 8, 0, weapon1dir, 5, 10);
    }
    if ((attack2t >= 21 && attack2t <= 22) && weapon1.isTouching(iwall4)) {
      weapon2.setFrame(0);
      weapon2.x = weapon1.x;
      weapon2.y = iwall4.y - 100;
      attack_all(weapon2, 8, 0, weapon1dir, -2, 10);
    }
    if (attack2t == 26) {
      weapon1.rotation = 0;
      weapon1.x = 1000;
      weapon2.x = 1000;
      player1combot = 0;
      player1attackt = 0;
    }
    if (attack2t >= 1) {
      attack2t = attack2t + 1;
    }
    if (attack2t >= maxattack2t) {
      attack2t = 0;
    }
  }
  //Attack 3
  if (attacks >= 4) {
    if (info == 0) {
      text("Flash blade [W]", 352 + finalboss * 155, 332 + finalboss * 130);
    }
    if (((keyDown("w") && attack3t == 0) && player1stamina >= 80) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 2000;
      player1stamina = player1stamina - 80;
      weapon1.setAnimation("shadowslice");
      weapon1.setFrame(6);
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      weapon1.scale = 0.4;
      attack3t = 1;
      maxplayer1attackt = 20;
      player1attackt = 1;
      player1combot = 1;
      weapon1.y = player1.y - 2;
    }
    if (attack3t >= 1 && attack3t <= 4) {
      hitnum = 100;
      if (attack3t == 1) {
        player1.x = player1.x + weapon1dir * 200;
        weapon1.x = player1.x + weapon1dir * -200;
        attack_all(weapon1, 32, 0.05, 0, 0, 30);
      }
    }
    if (attack3t == 5) {
      weapon1.setAnimation("light_blade");
      weapon1.scale = 1.2;
      weapon1.x = weapon1.x + weapon1dir * -40;
      weapon1.rotation = 270 * weapon1dir;
      weapon1.y = weapon1.y + 40;
    }
    if (attack3t >= 5 && attack3t <= 7) {
      weapon1.y = weapon1.y - 20;
      attack_all(weapon1, 10, 0, weapon1dir, -3, 10);
    }
    if (attack3t == 8) {
      weapon1.x = weapon1.x + weapon1dir * 40;
      weapon1.rotation = 90 * weapon1dir;
      weapon1.y = weapon1.y - 40;
    }
    if (attack3t >= 8 && attack3t <= 10) {
      weapon1.y = weapon1.y + 20;
      attack_all(weapon1, 10, 0, weapon1dir, 3, 10);
    }
    if (attack3t == 11) {
      weapon1.x = weapon1.x + weapon1dir * 40;
      weapon1.rotation = 270 * weapon1dir;
      weapon1.y = weapon1.y + 40;
    }
    if (attack3t >= 11 && attack3t <= 13) {
      weapon1.y = weapon1.y - 20;
      attack_all(weapon1, 10, 0, weapon1dir, -3, 10);
    }
    if (attack3t == 14) {
      weapon1.x = weapon1.x + weapon1dir * 40;
      weapon1.rotation = 90 * weapon1dir;
      weapon1.y = weapon1.y - 40;
    }
    if (attack3t >= 14 && attack3t <= 17) {
      weapon1.y = weapon1.y + 20;
      attack_all(weapon1, 10, 0, weapon1dir, 3, 10);
    }
    if (attack3t == 18) {
      weapon1.x = 1000;
      weapon1.rotation = 0;
      player1combot = 0;
      player1attackt = 0;
    }
    if (attack3t >= 1) {
      attack3t = attack3t + 1;
    }
    if (attack3t >= maxattack3t) {
      attack3t = 0;
    }
  }
  //Attack 4
  if (attacks >= 5) {
    if (info == 0) {
      text("Upper Slash [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
    }
    if (((keyDown("q") && attack4t == 0) && player1stamina >= 60) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("light_blade");
      weapon1.scale = 2;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      player1combot = 1;
      attack4t = 1;
      maxplayer1attackt = 20;
      player1attackt = 1;
      weapon1.rotation = weapon1dir * 180;
      weapon1.mirrorX(weapon1dir * -1);
    }
    if (attack4t >= 1 && attack4t <= 4) {
      player1stamina = player1stamina - 15;
      weapon1.x = player1.x + 70 * weapon1dir;
      weapon1.rotation = weapon1.rotation + -20 * weapon1dir;
      weapon1.y = player1.y + attack4t * -20;
      attack_all(weapon1, 10, 0, weapon1dir, -5, 10);
      if (attack4t == 3) {
        weapon1.x = 1000;
      }
    }
    if (attack4t == 5) {
      weapon1.setAnimation("shadowslice");
      weapon1.x = player1.x + 70 * weapon1dir;
      weapon1.tint = "cyan";
      attack_all(weapon1, 100, 2, weapon1dir, -5, 10);
    }
    if (attack4t == 15) {
      weapon1.x = 10000;
      weapon1.rotation = 0;
      weapon1.tint = "white";
      player1combot = 0;
      player1attackt = 0;
    }
    if (attack4t >= 1) {
      attack4t = attack4t + 1;
    }
    if (attack4t >= maxattack4t) {
      attack4t = 0;
    }
  }
  //Ultimate
  if (ultimate == 1) {
    if (info == 0 && ultcharge >= 1000) {
      textSize(8 + finalboss * 8);
      text("- Dice [E] -", 115 + finalboss * -90, 378 + finalboss * 170);
    }
    if (((keyDown("e") && ultt == 0) && ultcharge >= 1000) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("iwall1");
      weapon1.scale = 4;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      ultt = 1;
      maxplayer1attackt = 135;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon2.rotation = 0;
      player1attackt = 1;
      weapon1.tint = "cyan";
      weapon2.tint = "cyan";
    }
    if (ultt == 2) {
      weapon1.x = player1.x;
      weapon1.y = player1.y + 5;
      attack_all(weapon1, 1, 0, weapon1dir, 0, 100);
    }
    if (ultt >= 2 && ultt <= 120) {
      weapon1.setAnimation("shadowslice");
      weapon1.scale = 0.5;
      weapon2.setAnimation("shadowslice");
      weapon2.scale = 0.5;
      if (ultt % 4 == 1) {
        weapon1.x = player1.x + randomNumber(-100, 100);
        weapon1.y = player1.y + randomNumber(-200, 100);
        weapon1.rotation = randomNumber(1, 360);
        attack_all(weapon1, 8, randomNumber(-5, 5), weapon1dir, randomNumber(-5, 5), 100);
      }
      if ((ultt + 2) % 4 == 1) {
        weapon2.x = player1.x + randomNumber(-100, 100);
        weapon2.y = player1.y + randomNumber(-200, 100);
        weapon2.rotation = randomNumber(1, 360);
        attack_all(weapon2, 8, randomNumber(-5, 5), weapon1dir, randomNumber(-5, 5), 100);
      }
    }
    if (ultt == 121) {
      weapon1.scale = 4;
      weapon1.setAnimation("iwall1");
      weapon1.x = player1.x;
      weapon1.y = player1.y + 5;
      attack_all(weapon1, 120, 0, weapon1dir, 0, 50);
    }
    if (ultt == 121) {
      weapon2.x = 200;
      weapon2.rotation = 120;
      weapon2.scale = 3;
    }
    if (ultt == 130) {
      weapon1.x = 10000;
      weapon2.x = 10000;
      weapon1.tint = "white";
      weapon2.tint = "white";
      ultcharge = 0;
      player1attackt = 0;
    }
    if (ultt >= 1) {
      ultt = ultt + 1;
    }
    if (ultt >= maxultt) {
      ultt = 0;
    }
  }
}
function willis() {
  fill("white");
  strokeWeight(0.5);
  maxbaseattackt = 35;
  maxattack1t = 150;
  maxattack2t = 210;
  maxattack3t = 101;
  maxattack4t = 210;
  maxultt = 140;
  if (player1attackt >= 1) {
    player1attackt = player1attackt + 1;
  }
  if (player1attackt >= maxplayer1attackt) {
    player1attackt = 0;
  }
  //Base attack
  if (attacks >= 1) {
    if (info == 0) {
      text("The slam [A]", 352 + finalboss * 155, 392 + finalboss * 190);
    }
    if (((keyDown("a") && baseattackt == 0) && player1stamina >= 24) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      player1stamina = player1stamina - 24;
      weapon1.setAnimation("nerd_slam");
      weapon2.setAnimation("aydenboom");
      weapon1.setFrame(0);
      weapon1dir = player1dir;
      weapon1.scale = 0.6;
      weapon2.scale = 0.3;
      weapon1.mirrorX(weapon1dir);
      baseattackt = 1;
      maxplayer1attackt = 29;
      player1attackt = 1;
      weapon1.rotation = 0;
    }
    if (baseattackt >= 1 && baseattackt <= 22) {
      weapon1.x = player1.x + weapon1dir * 60;
      weapon1.y = player1.y - 30;
    }
    if (baseattackt == 23) {
      weapon1.x = 1000;
      weapon2.x = player1.x + weapon1dir * 100;
      weapon2.y = player1.y + 10;
      weapon2.setFrame(0);
      attack_all(weapon2, 32, -0.05, 0, 0, 20);
    }
    if (baseattackt == 29) {
      weapon2.x = 10000;
    }
    if (baseattackt >= 1) {
      baseattackt = baseattackt + 1;
    }
    if (baseattackt >= maxbaseattackt) {
      baseattackt = 0;
    }
  }
  //Attack 1
  if (attacks >= 2) {
    if (info == 0) {
      text("The fragrance [S]", 352 + finalboss * 155, 372 + finalboss * 170);
    }
    if (((keyDown("s") && attack1t == 0) && player1stamina >= 44) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("fart cloud");
      weapon1.scale = 0.7;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack1t = 1;
      weapon1.x = player1.x;
      weapon1.y = player1.y + 10;
      maxplayer1attackt = 42;
      player1attackt = 1;
      player1stamina = player1stamina - 44;
    }
    if (attack1t >= 1 && attack1t <= 11) {
      weapon1.setFrame(0);
      weapon1.y = weapon1.y + 2;
    }
    if (attack1t >= 12 && attack1t <= 40) {
      if (attack1t >= 12 && attack1t <= 25) {
        weapon1.scale = weapon1.scale + 0.15;
      }
      weapon1.y = weapon1.y - 1;
      attack_all(weapon1, 3, 0, weapon1dir, 0, 60);
    }
    if (attack1t == 41) {
      weapon1.x = 1000;
    }
    if (attack1t >= 1) {
      attack1t = attack1t + 1;
    }
    if (attack1t >= maxattack1t) {
      attack1t = 0;
    }
  }
  //Attack 2
  if (attacks >= 3) {
    if (info == 0) {
      text("The calories [D]", 352 + finalboss * 155, 352 + finalboss * 150);
    }
    if (((keyDown("d") && attack2t == 0) && player1stamina >= 0) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      player1combot = 1;
      weapon1.setAnimation("flask");
      weapon1dir = player1dir;
      weapon1.scale = 0.3;
      weapon1.mirrorX(weapon1dir * -1);
      weapon1.rotation = 0;
      attack2t = 1;
      maxplayer1attackt = 27;
      player1attackt = 1;
      weapon1.setFrame(0);
    }
    if (attack2t >= 7 && attack2t <= 15) {
      weapon1.x = player1.x + weapon1dir * 20;
      weapon1.y = player1.y - 15;
      weapon1.rotation = weapon1.rotation + weapon1dir * -10;
      player1hp = player1hp + 10;
      player1stamina = player1stamina + 10;
    }
    if (attack2t == 16) {
      weapon1.rotation = 0;
      weapon1.x = 1000;
      player1combot = 0;
      player1attackt = 0;
    }
    if (attack2t >= 1) {
      attack2t = attack2t + 1;
    }
    if (attack2t >= maxattack2t) {
      attack2t = 0;
    }
  }
  //Attack 3
  if (attacks >= 4) {
    if (info == 0) {
      text("The brain [W]", 352 + finalboss * 155, 332 + finalboss * 130);
    }
    if (((keyDown("w") && attack3t == 0) && player1stamina >= 30) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 2000;
      player1stamina = player1stamina - 30;
      weapon1.setAnimation("iwall2");
      weapon2.setAnimation("iwall2");
      weapon1.scale = 1;
      attack3t = 1;
      weapon1dir = player1dir;
      weapon2.x = 2 * randomNumber(1, 50);
      weapon2.y = 2 * randomNumber(1, 50);
      player1attacksp = 0.5 * (weapon2.x + weapon2.y);
      maxplayer1attackt = player1attacksp + 2;
      player1attackt = 1;
      weapon1.y = player1.y - 2;
    }
    if (attack3t >= 1 && attack3t <= player1attacksp) {
      weapon1.x = player1.x + 100 * weapon1dir;
      weapon1.y = player1.y;
      text((weapon2.x + " + ") + (weapon2.y + (" = " + attack3t * 2)), player1.x + 50 * weapon1dir, player1.y - 10);
      if (attack3t == player1attacksp) {
        attack_all(weapon1, player1attacksp * 2, player1attacksp * 0.1, weapon1dir, 0, Math.round(player1attacksp * 0.5));
      }
    }
    if (attack3t == player1attacksp + 1) {
      weapon1.x = 1000;
      weapon2.x = 1000;
      player1attackt = 0;
    }
    if (attack3t >= 1) {
      attack3t = attack3t + 1;
    }
    if (attack3t >= maxattack3t) {
      attack3t = 0;
    }
  }
  //Attack 4
  if (attacks >= 5) {
    if (info == 0) {
      text("The friends [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
    }
    if (((keyDown("q") && attack4t == 0) && player1stamina >= 25) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("storyteller");
      player1stamina = player1stamina - 25;
      weapon1.scale = 0.8;
      weapon1dir = player1dir * -1;
      weapon2.setAnimation("socp");
      weapon2.scale = 0.8;
      weapon2dir = player1dir;
      weapon2.mirrorX(weapon2dir);
      player1combot = 1;
      attack4t = 1;
      maxplayer1attackt = 20;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon2.rotation = 0;
      weapon1.mirrorX(weapon1dir * -1);
      weapon1.x = player1.x + 10 * weapon1dir;
      weapon1.y = player1.y;
      weapon2.x = player1.x + -10 * weapon1dir;
      weapon2.y = player1.y;
    }
    if (attack4t >= 1 && attack4t <= 18) {
      weapon1.x = weapon1.x + 10 * weapon1dir;
      weapon1.rotation = weapon1.rotation + 20 * weapon1dir;
      attack_all(weapon1, 6, 5, weapon1dir, 0, 10);
      weapon2.x = weapon2.x + 10 * weapon2dir;
      weapon2.rotation = weapon2.rotation + 20 * weapon2dir;
      attack_all(weapon2, 6, 5, weapon2dir, 0, 10);
    }
    if (attack4t == 19) {
      weapon1.x = 10000;
      weapon1.rotation = 0;
      weapon2.x = 10000;
      weapon2.rotation = 0;
      player1combot = 0;
      player1attackt = 0;
    }
    if (attack4t >= 1) {
      attack4t = attack4t + 1;
    }
    if (attack4t >= maxattack4t) {
      attack4t = 0;
    }
  }
  //Ultimate
  if (ultimate == 1) {
    if (info == 0 && ultcharge >= 1000) {
      textSize(8 + finalboss * 8);
      text("- The scratch [E] -", 115 + finalboss * -90, 378 + finalboss * 170);
    }
    if (((keyDown("e") && ultt == 0) && ultcharge >= 1000) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.mirrorX(1);
      weapon2.mirrorX(1);
      weapon1.setAnimation("iwall1");
      weapon1.scale = 4;
      ultt = 1;
      maxplayer1attackt = 131;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon2.rotation = 0;
      player1attackt = 1;
      weapon1dir = 20;
      weapon2dir = -30;
    }
    if (ultt == 2) {
      weapon1.x = player1.x;
      weapon1.y = player1.y + 5;
      attack_all(weapon1, 1, 0, weapon1dir, 0, 100);
      weapon2.setFrame(0);
    }
    if (ultt >= 2 && ultt <= 12) {
      weapon1.setAnimation("8ball");
      weapon1.scale = 0.25;
      weapon1.setFrame(0);
      weapon2.setAnimation("cue_shot");
      weapon2.scale = 0.75;
      weapon1.x = 150;
      weapon1.y = 260;
      weapon2.x = 80;
      weapon2.y = 370;
      weapon2.rotation = 305;
    }
    if (ultt == 12) {
      weapon2.x = 1000;
      weapon2.rotation = 0;
    }
    if (ultt >= 13 && ultt <= 129) {
      weapon1.x = weapon1.x + weapon1dir;
      weapon1.y = weapon1.y + weapon2dir;
      attack_all(weapon1, 10, 0, weapon1dir, 0, 100);
      if (weapon1.isTouching(iwall1) || weapon1.isTouching(iwall2)) {
        weapon1dir = weapon1dir * (-0.1 * randomNumber(9, 11));
      }
      if (weapon1.isTouching(iwall3) || weapon1.isTouching(iwall4)) {
        weapon2dir = weapon2dir * (-0.1 * randomNumber(9, 11));
      }
      if (weapon1.isTouching(iwalls)) {
        weapon2.setAnimation("fireballboom");
        weapon2.scale = 1.5;
        weapon2.x = weapon1.x;
        weapon2.y = weapon1.y;
        attack_all(weapon2, 100, 0, weapon1dir, 0, 100);
      } else {
        weapon2.setAnimation("iwall1");
        weapon2.scale = 4;
        weapon2.x = 200;
        attack_all(weapon2, 0, 0, weapon1dir, 0, 100);
      }
    }
    if (ultt == 129) {
      weapon2.setAnimation("fireballboom");
      weapon2.scale = 5;
      weapon2.x = weapon1.x;
      weapon2.y = weapon1.y;
      attack_all(weapon2, 100, 0, weapon1dir, 0, 100);
    }
    if (ultt == 130) {
      weapon1.x = 10000;
      weapon2.x = 10000;
      weapon1.rotation = 0;
      weapon2.rotation = 0;
      ultcharge = 0;
      player1attackt = 0;
    }
    if (ultt >= 1) {
      ultt = ultt + 1;
    }
    if (ultt >= maxultt) {
      ultt = 0;
    }
  }
}
function demon() {
  fill("white");
  strokeWeight(0.5);
  maxbaseattackt = 35;
  maxattack1t = 150;
  maxattack2t = 280;
  maxattack3t = 120;
  maxattack4t = 300;
  maxultt = 200;
  if (player1attackt >= 1) {
    player1attackt = player1attackt + 1;
  }
  if (player1attackt >= maxplayer1attackt) {
    player1attackt = 0;
  }
  text("Rage: " + (Math.round(player1attacksp) + "%"), player1.x, player1.y + 35);
  if (player1attacksp >= 1) {
    player1attacksp = player1attacksp - (0.1 + player1attacksp2 * 0.01);
    player1attacksp2 = player1attacksp2 + 1;
  } else {
    player1attacksp = 0;
    player1attacksp2 = 0;
  }
  //Base attack
  if (attacks >= 1) {
    if (info == 0) {
      text("Trident [A]", 352 + finalboss * 155, 392 + finalboss * 190);
    }
    if (((keyDown("a") && baseattackt == 0) && player1stamina >= 45) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      player1stamina = player1stamina - 45;
      weapon1.setAnimation("trident");
      weapon1dir = player1dir;
      weapon1.scale = 0.3;
      weapon1.mirrorX(weapon1dir);
      baseattackt = 1;
      maxplayer1attackt = 29;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon1.x = player1.x + weapon1dir * -10;
    }
    if (baseattackt >= 1 && baseattackt <= 3) {
      weapon1.x = weapon1.x + weapon1dir * -3;
      weapon1.y = player1.y - 2;
    }
    if (baseattackt >= 4 && baseattackt <= 7) {
      weapon1.x = weapon1.x + weapon1dir * 25;
      weapon1.y = player1.y - 2;
    }
    if (baseattackt == 10) {
      attack_all(weapon1, 32 * (1 + player1attacksp * 0.001), 10, weapon1dir, 0, 20);
      weapon1.x = weapon1.x + weapon1dir * 40;
    }
    if (baseattackt >= 11 && baseattackt <= 14) {
      weapon1.x = weapon1.x + weapon1dir * -25;
      weapon1.y = player1.y - 2;
      attack_all(weapon1, 8 * (1 + player1attacksp * 0.001), -5, weapon1dir, 0, 20);
    }
    if (baseattackt == 14) {
      weapon1.x = 1000;
    }
    if (baseattackt >= 1) {
      baseattackt = baseattackt + 1;
    }
    if (baseattackt >= maxbaseattackt) {
      baseattackt = 0;
    }
  }
  //Attack 1
  if (attacks >= 2) {
    if (info == 0) {
      text("Recursive boom [S]", 352 + finalboss * 155, 372 + finalboss * 170);
    }
    if (((keyDown("s") && attack1t == 0) && player1stamina >= 110) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("fireballboom");
      weapon2.setAnimation("iwall1");
      weapon1.scale = 1.5;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      attack1t = 1;
      weapon1.x = player1.x;
      weapon2.x = weapon1.x;
      weapon1.y = player1.y + 10;
      maxplayer1attackt = 22;
      player1attackt = 1;
    }
    if (attack1t >= 1 && attack1t <= 20) {
      if (attack1t % 2 == 1) {
        weapon1.rotation = randomNumber(1, 360);
        player1stamina = player1stamina - 11;
        weapon1.x = weapon2.x + weapon1dir * 10;
        attack_all(weapon1, 15 * (1 + player1attacksp * 0.001), 2, weapon1dir, 0, 5);
        weapon2.x = weapon1.x;
        weapon1.y = weapon1.y + randomNumber(-5, 5);
      } else {
        weapon1.x = 1000;
      }
    }
    if (attack1t == 21) {
      weapon1.x = 1000;
      weapon2.x = 1000;
      weapon1.rotation = 0;
    }
    if (attack1t >= 1) {
      attack1t = attack1t + 1;
    }
    if (attack1t >= maxattack1t) {
      attack1t = 0;
    }
  }
  //Attack 2
  if (attacks >= 3) {
    if (info == 0) {
      text("Flame pillar [D]", 352 + finalboss * 155, 352 + finalboss * 150);
    }
    if (((keyDown("d") && attack2t == 0) && player1stamina >= 150) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.setAnimation("flame_pillar");
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir * -1);
      weapon2.setAnimation("flame_pillar");
      weapon2dir = player1dir;
      weapon1.scale = 1;
      weapon2.scale = 1;
      weapon2.mirrorX(weapon1dir * -1);
      attack2t = 1;
      maxplayer1attackt = 27;
      player1attackt = 1;
      weapon1.rotation = weapon1dir * 90;
      weapon2.rotation = weapon1dir * 90;
      weapon1.x = player1.x + weapon1dir * -60;
      weapon2.x = player1.x + weapon1dir * 60;
      weapon1.y = player1.y - 15;
      weapon2.y = player1.y - 15;
    }
    if (attack2t >= 1 && attack2t <= 25) {
      if (attack2t >= 1 && attack2t <= 3) {
        weapon1.y = weapon1.y - 40;
        weapon2.y = weapon2.y - 40;
        weapon1.scale = weapon1.scale + 0.2;
        weapon2.scale = weapon2.scale + 0.2;
      }
      player1stamina = player1stamina - 6;
      attack_all(weapon1, 5 * (1 + player1attacksp * 0.001), -0.09, 0, 0, 25);
      attack_all(weapon2, 5 * (1 + player1attacksp * 0.001), -0.09, 0, 0, 25);
    }
    if (attack2t == 26) {
      weapon1.rotation = 0;
      weapon1.x = 1000;
      weapon2.rotation = 0;
      weapon2.x = 1000;
      player1attackt = 0;
    }
    if (attack2t >= 1) {
      attack2t = attack2t + 1;
    }
    if (attack2t >= maxattack2t) {
      attack2t = 0;
    }
  }
  //Attack 3
  if (attacks >= 4) {
    if (info == 0) {
      text("Grab [W]", 352 + finalboss * 155, 332 + finalboss * 130);
    }
    if (((keyDown("w") && attack3t == 0) && player1stamina >= 80) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 1;
      player1stamina = player1stamina - 80;
      weapon1.setAnimation("punch");
      weapon1.scale = 1;
      attack3t = 1;
      weapon1dir = player1dir;
      weapon1.mirrorX(weapon1dir);
      weapon1.rotation = 0;
      maxplayer1attackt = 25;
      player1attackt = 1;
    }
    if (attack3t >= 1 && attack3t <= 7) {
      attack_all(weapon1, 0, 0, weapon1dir, -2.5, 90);
      weapon1.x = player1.x + 20 * weapon1dir;
      weapon1.y = player1.y - attack3t * 10;
      weapon1.rotation = weapon1.rotation + weapon1dir * -10;
      hitnum = 1;
    }
    if (attack3t >= 12 && attack3t <= 13) {
      attack_all(weapon1, 0, 0, weapon1dir, 10, 30);
    }
    if (attack3t >= 14 && attack3t <= 16) {
      attack_all(weapon1, 30 * (1 + player1attacksp * 0.001), 0, weapon1dir, 25, 30);
      weapon1.x = player1.x + 20 * weapon1dir;
      weapon1.y = weapon1.y + 30;
      weapon1.rotation = weapon1.rotation + weapon1dir * 22;
      hitnum = 1;
    }
    if (attack3t == 16) {
      weapon2.setAnimation("aydenboom");
      weapon2.scale = 0.2;
      weapon2.x = weapon1.x + weapon1dir * 20;
      weapon2.y = weapon1.y - 5;
      attack_all(weapon2, 20 * (1 + player1attacksp * 0.001), -0.1, 0, 0, 30);
    }
    if (attack3t == 21) {
      weapon2.x = 1000;
    }
    if (attack3t == 24) {
      weapon1.x = 1000;
      player1attackt = 0;
    }
    if (attack3t >= 1) {
      attack3t = attack3t + 1;
    }
    if (attack3t >= maxattack3t) {
      attack3t = 0;
    }
  }
  //Attack 4
  if (attacks >= 5) {
    if (info == 0) {
      text("Eat [Q]", 352 + finalboss * 155, 312 + finalboss * 110);
    }
    if (((keyDown("q") && attack4t == 0) && player1stamina >= 200) && (player1attackt == 0 && player1stun == 0)) {
      weapon1.setFrame(0);
      weapon1.setAnimation("bite");
      player1stamina = player1stamina - 200;
      weapon1.scale = 0.8;
      weapon1dir = player1dir;
      player1combot = 1;
      attack4t = 1;
      maxplayer1attackt = 20;
      player1attackt = 1;
      weapon1.rotation = 0;
      weapon1.mirrorX(weapon1dir);
    }
    if (attack4t >= 1 && attack4t <= 18) {
      weapon1.x = player1.x + 60 * weapon1dir;
      weapon1.y = player1.y - 40;
    }
    if (attack4t >= 11 && attack4t <= 14) {
      if (!weapon1.isTouching(sabillon) && weapon1.isTouching(npcs)) {
        player1hp = player1hp + 9;
      }
      if (attack4t >= 12 && attack4t <= 13) {
        hitnum = 1;
        attack_all(weapon1, 140 * (1 + player1attacksp * 0.001), -2, weapon1dir, 0, 10);
      }
      weapon1.x = player1.x + (attack4t * 10) * weapon1dir;
      weapon1.scale = weapon1.scale + 0.2;
    }
    if (attack4t >= 15 && attack4t <= 18) {
      weapon1.x = player1.x + 55 * weapon1dir;
      weapon1.scale = 0.8;
    }
    if (attack4t == 19) {
      weapon1.x = 10000;
      weapon1.rotation = 0;
      weapon2.x = 10000;
      weapon2.rotation = 0;
      player1combot = 0;
      player1attackt = 0;
    }
    if (attack4t >= 1) {
      attack4t = attack4t + 1;
    }
    if (attack4t >= maxattack4t) {
      attack4t = 0;
    }
  }
  //Ultimate
  if (ultimate == 1) {
    if (info == 0 && ultcharge >= 1000) {
      textSize(8 + finalboss * 8);
      text("- Recharge & Discharge [E] -", 115 + finalboss * -90, 378 + finalboss * 170);
    }
    if (((keyDown("e") && ultt == 0) && ultcharge >= 1000) && (player1attackt == 0 && player1stun == 0)) {
      hitnum = 3000;
      weapon1.mirrorX(1);
      ultt = 1;
      maxplayer1attackt = 181;
      player1attackt = 1;
      weapon1dir = 20;
      weapon2dir = 0;
      weapon1.setAnimation("bite");
      weapon1.scale = 0.8;
      weapon1dir = player1dir;
      weapon1.rotation = 0;
      weapon1.mirrorX(weapon1dir);
      weapon1.rotation = 0;
      weapon2.rotation = 0;
    }
    if (ultt >= 2 && ultt <= 40) {
      text(weapon2dir + " / 8 Charges", player1.x, player1.y - 15);
    }
    if (ultt == 2) {
      weapon1.setFrame(0);
    }
    if (ultt >= 2 && ultt <= 19) {
      weapon1.x = player1.x + 60 * weapon1dir;
      weapon1.y = player1.y - 40;
    }
    if (ultt >= 12 && ultt <= 15) {
      if (!weapon1.isTouching(sabillon) && weapon1.isTouching(npcs)) {
        player1hp = player1hp + 9;
        weapon2dir = weapon2dir + 1;
      }
      if (ultt >= 13 && ultt <= 14) {
        hitnum = 1;
        attack_all(weapon1, 70 * (1 + player1attacksp * 0.001), -2, weapon1dir, 0, 10);
      }
      weapon1.x = player1.x + (ultt * 10) * weapon1dir;
      weapon1.scale = weapon1.scale + 0.2;
    }
    if (ultt >= 16 && ultt <= 19) {
      weapon1.x = player1.x + 55 * weapon1dir;
      weapon1.scale = 0.8;
    }
    if (ultt == 20) {
      weapon1.setFrame(0);
      weapon1.mirrorX(weapon1dir * -1);
    }
    if (ultt >= 20 && ultt <= 37) {
      weapon1.x = player1.x + -60 * weapon1dir;
      weapon1.y = player1.y - 40;
    }
    if (ultt >= 30 && ultt <= 33) {
      if (!weapon1.isTouching(sabillon) && weapon1.isTouching(npcs)) {
        weapon2dir = weapon2dir + 1;
        player1hp = player1hp + 9;
      }
      if (ultt >= 31 && ultt <= 32) {
        hitnum = 1;
        attack_all(weapon1, 70 * (1 + player1attacksp * 0.001), -2, weapon1dir, 0, 10);
      }
      weapon1.x = player1.x + ((ultt - 17) * -10) * weapon1dir;
      weapon1.scale = weapon1.scale + 0.2;
    }
    if (ultt >= 34 && ultt <= 37) {
      weapon1.x = player1.x + -55 * weapon1dir;
      weapon1.scale = 0.8;
    }
    if (ultt == 40) {
      weapon1.x = 10000;
      weapon1.setFrame(0);
      weapon1.mirrorX(weapon1dir * 1);
      weapon2.scale = 0.12 * weapon2dir;
      hitnum = 3000;
      if (weapon2dir == 0) {
        ultt = 179;
      }
    }
    if (ultt >= 41 && ultt <= 179) {
      weapon2.mirrorX(player1dir);
      weapon2.setAnimation("flame_pillar");
      if (ultt % 20 - 8 == 0 && ultt < 130) {
        weapon2.scale = weapon2.scale + 0.04 * weapon2dir;
      }
      weapon2.x = player1.x + (115 * weapon2.scale) * player1dir;
      weapon2.y = player1.y + -1;
      player1.x = player1.x + player1dir * (-1 * weapon2.scale);
      attack_all(weapon2, (2 * (1 + player1attacksp * 0.001)) * weapon2.scale, 3, player1dir, 0, 130);
    }
    if (ultt == 180) {
      weapon1.x = 10000;
      weapon2.x = 10000;
      if (weapon2dir == 0) {
        ultcharge = 750;
      } else {
        ultcharge = 0;
      }
      player1attackt = 0;
    }
    if (ultt >= 1) {
      ultt = ultt + 1;
    }
    if (ultt >= maxultt) {
      ultt = 0;
    }
  }
}
function attackscd() {
  noStroke();
  strokeWeight(0.5);
  if (keyWentDown("i")) {
    info = info + 1;
    if (info > 1) {
      info = 0;
    }
  }
  textSize(8);
  if (info == 0) {
    if (player1attackt != 0) {
      fill("white");
      arc(295 + finalboss * 100, 385 + finalboss * 190, 15 * (1 + finalboss), 15 * (1 + finalboss), 0, 360 * (player1attackt / maxplayer1attackt));
    }
    if (blessedt > 1) {
      fill("orange");
      arc(235 + finalboss * 100, 385 + finalboss * 190, 15 * (1 + finalboss), 15 * (1 + finalboss), 0, 360 * (blessedt / 1800));
    }
    stroke("gray");
    if (attacks >= 1) {
      fill("silver");
      rect(310 + finalboss * 115, 380 + finalboss * 195 + shrinkUI, 80 * (1 + finalboss), (15 - shrinkUI) * (1 + finalboss));
      if (baseattackt == 0) {
        rect(310 + finalboss * 115, 380 + finalboss * 195 + shrinkUI, 80 * (1 + finalboss), (15 - shrinkUI) * (1 + finalboss));
      } else {
        fill("black");
        rect(310 + finalboss * 115, 380 + finalboss * 195 + shrinkUI, (baseattackt / maxbaseattackt) * (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      }
    }
    if (attacks >= 2) {
      fill("silver");
      rect(310 + finalboss * 115, (360 + finalboss * 175) + shrinkUI, (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      if (attack1t == 0) {
        rect(310 + finalboss * 115, 360 + finalboss * 175 + shrinkUI, (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      } else {
        fill("black");
        rect(310 + finalboss * 115, 360 + finalboss * 175 + shrinkUI, (attack1t / maxattack1t) * (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      }
    }
    if (attacks >= 3) {
      fill("silver");
      rect(310 + finalboss * 115, 340 + finalboss * 155 + shrinkUI, (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      if (attack2t == 0) {
        rect(310 + finalboss * 115, 340 + finalboss * 155 + shrinkUI, (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      } else {
        fill("black");
        rect(310 + finalboss * 115, 340 + finalboss * 155 + shrinkUI, (attack2t / maxattack2t) * (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      }
    }
    if (attacks >= 4) {
      fill("silver");
      rect(310 + finalboss * 115, 320 + finalboss * 135 + shrinkUI, (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      if (attack3t == 0) {
        rect(310 + finalboss * 115, 320 + finalboss * 135 + shrinkUI, (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      } else {
        fill("black");
        rect(310 + finalboss * 115, 320 + finalboss * 135 + shrinkUI, (attack3t / maxattack3t) * (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      }
    }
    if (attacks >= 5) {
      fill("silver");
      rect(310 + finalboss * 115, 300 + finalboss * 115 + shrinkUI, (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      if (attack4t == 0) {
        rect(310 + finalboss * 115, 300 + finalboss * 115 + shrinkUI, (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      } else {
        fill("black");
        rect(310 + finalboss * 115, 300 + finalboss * 115 + shrinkUI, (attack4t / maxattack4t) * (80 * (1 + finalboss)), (15 - shrinkUI) * (1 + finalboss));
      }
    }
  } else {
    fill("silver");
    rect(235, 230, 150, 165);
    fill("white");
    rect(237, 232, 146, 161);
    fill("gray");
    textSize(11);
    if (info == 1) {
      text("this feature was removed", 240, 310, 140);
    }
  }
  if (ultimate == 1) {
    stroke("gray");
    if (ultcharge > 1000) {
      ultcharge = 1000;
    }
    if (ultcharge < 1000) {
      fill("white");
      textSize(8 + finalboss * 8);
      text("- Ultimate Power (" + (Math.round(ultcharge * 100) / 1000 + "%) -"), 115 + finalboss * -90 , 378 + finalboss * 170);
    }
    fill("silver");
    rect(10 + finalboss * -190, 380 + finalboss * 175, (205 * (1 + finalboss)), 2 * (1 + finalboss));
    fill("cyan");
    rect(10 + finalboss * -190, 380 + finalboss * 175, (ultcharge / 1000) * (205 * (1 + finalboss)), 2 * (1 + finalboss));
  }
}
function dragon_flames(dmg, wep, t) {
  blessingattack = 1;
  attack_dmg(wep, nerd1, dmg, 0, 0, t);
  attack_dmg(wep, skeleton1, dmg, 0, 0, t);
  attack_dmg(wep, skeleton2, dmg, 0, 0, t);
  attack_dmg(wep, sabillon, dmg, 0, 0, t);
  if (blob.scale == 0.5) {
    attack_dmg(wep, blob, dmg, 0, 0, t);
  }
  attack_dmg(wep, rock1, dmg, 0, 0, t);
  attack_dmg(wep, chomper1, dmg, 0, 0, t);
  attack_dmg(wep, snowhead, dmg, 0, 0, t);
  attack_dmg(wep, snowbody, dmg, 0, 0, t);
  attack_dmg(wep, sword1, dmg, 0, 0, t);
  attack_dmg(wep, emperor, dmg, 0, 0, t);
  attack_dmg(wep, princess1, dmg, 0, 0, t);
  attack_dmg(wep, storyteller, dmg, 0, 0, t);
  attack_dmg(wep, dragon1, dmg, 0, 0, t);
  attack_dmg(wep, inferno, dmg, 0, 0, t);
  attack_dmg(wep, socp1, dmg, 0, 0, t);
  attack_dmg(wep, cloud, dmg, 0, 0, t);
  attack_dmg(wep, cloud1, dmg, 0, 0, t);
  attack_dmg(wep, cloud2, dmg, 0, 0, t);
  attack_dmg(wep, nerd, dmg, 0, 0, t);
  attack_dmg(wep, champ, dmg, 0, 0, t);
  blessingattack = 0;
}
function attack_dmg(weapon, npc, dmg, kbX, kbY, combot) {
  if (weapon.isTouching(npc) && (blessingattack == 1 || hitnum > 0)) {
    if (floornpcs != 0) {
      if (ultimate == 1) {
        if (player1class == 0) {
          ultcharge = ultcharge + (dmg * (2.5 * (1 + champion * 2))) / dmmulti;
        } else if ((player1class == 1)) {
          ultcharge = ultcharge + (dmg * 4) / dmmulti;
        } else if ((player1class == 2)) {
          ultcharge = ultcharge + (dmg * 1.5) / dmmulti;
        } else if ((player1class == 3)) {
          ultcharge = ultcharge + (dmg * 1.2) / dmmulti;
        } else if ((player1class == 4)) {
          ultcharge = ultcharge + (dmg * 0.125) / dmmulti;
        } else if ((player1class == 5)) {
          ultcharge = ultcharge + (dmg * 1.6) / dmmulti;
        } else if ((player1class == 6)) {
          ultcharge = ultcharge + (dmg * 1.2) / dmmulti;
        } else if ((player1class == 7)) {
          ultcharge = ultcharge + (dmg * 0.9) / dmmulti;
        }
      }
      if (player1class == 7) {
        player1attacksp = player1attacksp + dmg / (0.25 * player1attacksp + 1);
      }
    }
    if (npc == nerd1) {
      nerd1hp = nerd1hp - dmg;
      nerd1combot = combot;
    }
    if (npc == skeleton1) {
      skeleton1hp = skeleton1hp - dmg;
      skeleton1combot = combot;
    }
    if (npc == skeleton2) {
      skeleton2hp = skeleton2hp - dmg;
      skeleton2combot = combot;
    }
    if (npc == sabillon) {
      sabillon1hp = sabillon1hp - dmg;
      sabillon1combot = combot;
    }
    if (npc == blob) {
      blobhp = blobhp - dmg;
      blobcombot = combot;
    }
    if (npc == rock1) {
      rock1hp = rock1hp - dmg;
      rock1combot = combot;
    }
    if (npc == chomper1) {
      chomper1hp = chomper1hp - dmg;
      chomper1combot = combot;
    }
    if (npc == snowhead) {
      snowmanhp = snowmanhp - dmg;
      snowmancombot = combot;
    }
    if (npc == snowbody) {
      snowmanhp = snowmanhp - dmg;
      snowmancombot = combot;
    }
    if (npc == sword1) {
      sword1hp = sword1hp - dmg;
      sword1combot = combot;
    }
    if (npc == emperor) {
      emperorhp = emperorhp - dmg;
      emperorcombot = combot;
    }
    if (npc == princess1) {
      princess1hp = princess1hp - dmg;
      princess1combot = combot;
    }
    if (npc == storyteller) {
      storytellerhp = storytellerhp - dmg;
      storytellercombot = combot;
    }
    if (npc == dragon1) {
      dragon1hp = dragon1hp - dmg;
      dragon1combot = combot;
    }
    if (npc == inferno) {
      infernohp = infernohp - dmg;
      infernocombot = combot;
    }
    if (npc == socp1) {
      socp1hp = socp1hp - dmg;
      socp1combot = combot;
    }
    if (npc == cloud) {
      cloudhp = cloudhp - dmg;
      cloudcombot = 0;
    }
    if (npc == cloud1) {
      cloudhp = cloudhp - dmg;
      cloud1hp = cloud1hp - dmg;
      cloud1combot = combot;
    }
    if (npc == cloud2) {
      cloudhp = cloudhp - dmg;
      cloud2hp = cloud2hp - dmg;
      cloud2combot = combot;
    }
    if (npc == nerd) {
      nerdhp = nerdhp - dmg;
      nerdcombot = combot;
    }
    if (npc == champ) {
      champhp = champhp - dmg;
      champcombot = combot;
    }
    npc.velocityX = npc.velocityX + kbX;
    npc.velocityY = npc.velocityY + kbY;
    hitnum = hitnum - 1;
  }
}
function attack_all(weapon, dmg, kbX, weapondir, kbY, combot) {
  if (weapondir == 0) {
    attack_dmg(weapon, nerd1, dmg * dmmulti, (weapon.x - nerd1.x) * kbX, (weapon.y - nerd1.y) * kbY, combot);
    attack_dmg(weapon, skeleton1, dmg * dmmulti, (weapon.x - skeleton1.x) * kbX, (weapon.y - skeleton1.y) * kbY, combot);
    attack_dmg(weapon, skeleton2, dmg * dmmulti, (weapon.x - skeleton2.x) * kbX, (weapon.y - skeleton2.y) * kbY, combot);
    attack_dmg(weapon, sabillon, dmg * dmmulti, (weapon.x - sabillon.x) * kbX, 0.5 * (weapon.y - sabillon.y) * kbY, combot);
    if (blob.scale == 0.5) {
      attack_dmg(weapon, blob, dmg * dmmulti, (weapon.x - blob.x) * kbX, (weapon.y - blob.y) * kbY, Math.round(0.5 * combot));
    }
    attack_dmg(weapon, rock1, dmg * dmmulti, (weapon.x - rock1.x) * kbX, (weapon.y - rock1.y) * kbY, combot);
    attack_dmg(weapon, chomper1, dmg * dmmulti, (weapon.x - chomper1.x) * kbX, (weapon.y - chomper1.y) * kbY, combot);
    attack_dmg(weapon, snowhead, dmg * dmmulti, 0, 0, Math.round(0.5 * combot));
    attack_dmg(weapon, snowbody, dmg * dmmulti, 0, 0, Math.round(0.5 * combot));
    attack_dmg(weapon, sword1, dmg * dmmulti, (weapon.x - sword1.x) * kbX, (weapon.y - sword1.y) * kbY, combot);
    attack_dmg(weapon, emperor, dmg * dmmulti, (weapon.x - emperor.x) * kbX, (weapon.y - emperor.y) * kbY, Math.round(0.5 * combot));
    attack_dmg(weapon, princess1, dmg * dmmulti, (weapon.x - princess1.x) * kbX, (weapon.y - princess1.y) * kbY, combot);
    attack_dmg(weapon, storyteller, dmg * dmmulti, (weapon.x - storyteller.x) * kbX, (weapon.y - storyteller.y) * kbY, Math.round(0.5 * combot));
    attack_dmg(weapon, dragon1, dmg * dmmulti, (weapon.x - dragon1.x) * kbX, (weapon.y - dragon1.y) * kbY, combot);
    attack_dmg(weapon, inferno, dmg * dmmulti, (weapon.x - inferno.x) * kbX, (weapon.y - inferno.y) * kbY, Math.round(0.5 * combot));
    attack_dmg(weapon, socp1, dmg * dmmulti, (weapon.x - socp1.x) * kbX, (weapon.y - socp1.y) * kbY, combot);
    attack_dmg(weapon, cloud, dmg * dmmulti, 0, 0, 0);
    attack_dmg(weapon, cloud1, dmg * dmmulti, (weapon.x - cloud1.x) * kbX, (weapon.y - cloud1.y) * kbY, combot);
    attack_dmg(weapon, cloud2, dmg * dmmulti, (weapon.x - cloud2.x) * kbX, (weapon.y - cloud2.y) * kbY, combot);
    attack_dmg(weapon, nerd, dmg * dmmulti, (weapon.x - nerd.x) * kbX, (weapon.y - nerd.y) * kbY, Math.round(0.5 * combot));
    attack_dmg(weapon, champ, dmg * dmmulti, (weapon.x - champ.x) * kbX, (weapon.y - champ.y) * kbY, Math.round(0.5 * combot));
  } else {
    attack_dmg(weapon, nerd1, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, skeleton1, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, skeleton2, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, sabillon, dmg * dmmulti, kbX * weapondir, 0.5 * kbY, combot);
    if (blob.scale == 0.5) {
      attack_dmg(weapon, blob, dmg * dmmulti, kbX * weapondir, kbY, Math.round(0.5 * combot));
    }
    attack_dmg(weapon, rock1, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, chomper1, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, snowhead, dmg * dmmulti, 0, 0, Math.round(0.5 * combot));
    attack_dmg(weapon, snowbody, dmg * dmmulti, 0, 0, Math.round(0.5 * combot));
    attack_dmg(weapon, sword1, dmg * dmmulti, kbX * weapondir, 0.5 * kbY, combot);
    attack_dmg(weapon, emperor, dmg * dmmulti, kbX * weapondir, 0.5 * kbY, Math.round(0.5 * combot));
    attack_dmg(weapon, princess1, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, storyteller, dmg * dmmulti, kbX * weapondir, kbY, Math.round(0.5 * combot));
    attack_dmg(weapon, dragon1, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, inferno, dmg * dmmulti, kbX * weapondir, kbY, Math.round(0.5 * combot));
    attack_dmg(weapon, socp1, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, cloud, dmg * dmmulti, 0, 0, 0);
    attack_dmg(weapon, cloud1, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, cloud2, dmg * dmmulti, kbX * weapondir, kbY, combot);
    attack_dmg(weapon, nerd, dmg * dmmulti, kbX * weapondir, 0.5 * kbY, Math.round(0.5 * combot));
    attack_dmg(weapon, champ, dmg * dmmulti, kbX * weapondir, 0.5 * kbY, Math.round(0.5 * combot));
  }
}
function friction(c_velocity, c_weight) {
  if (c_velocity.velocityX > 0.25 * c_weight) {
    c_velocity.velocityX = c_velocity.velocityX - 0.25 * c_weight;
  }
  if (c_velocity.velocityX < -0.25 * c_weight) {
    c_velocity.velocityX = c_velocity.velocityX + 0.25 * c_weight;
  }
  if (c_velocity.velocityX >= c_weight * -0.25 && c_velocity.velocityX <= c_weight * 0.25) {
    c_velocity.velocityX = 0;
  }
}
function upgrade() {
  fill("pink");
  fill("white");
  textSize(10);
  text("Upgrades (" + (upgrades + " left)"), 200, 100);
  if ((openupgrades1 + openupgrades2) + (openupgrades3 + (openupgrades4 + openupgrades5)) != 3) {
    upgrade_randomizer();
  } else if ((marketopen == 0)) {
    if (openupgrades1 == 1 && keyWentDown("1")) {
      if (upgrades >= 1) {
        coins = coins + 50;
        upgrades = upgrades - 1;
      }
    }
    if (openupgrades2 == 1 && keyWentDown("2")) {
      if (upgrades >= 1) {
        extraregenmulti = extraregenmulti + 0.05;
        upgrades = upgrades - 1;
      }
    }
    if (openupgrades3 == 1 && keyWentDown("3")) {
      if (upgrades >= 1) {
        speedmulti = speedmulti + 0.08;
        upgrades = upgrades - 1;
      }
    }
    if (openupgrades4 == 1 && keyWentDown("4")) {
      if (upgrades >= 1) {
        dmmulti = dmmulti + 0.04;
        upgrades = upgrades - 1;
      }
    }
    if (openupgrades5 == 1 && keyWentDown("5")) {
      if (upgrades >= 1) {
        extrastaminaregen = extrastaminaregen + 0.09;
        upgrades = upgrades - 1;
      }
    }
  }
  if (upgrades < 0) {
    upgrades = 0;
  }
  if (openupgrades1 == 1) {
    text("+50 coins [press 1]", 200, 120);
  }
  if (openupgrades2 == 1) {
    text("Additional 5% health regeneration (" + (Math.round((extraregenmulti + 0.15) * 100) + "%) [press 2]"), 200, 120 + openupgrades1 * 20);
  }
  if (openupgrades3 == 1) {
    text("Additional 8% increased movement speed (" + (Math.round(speedmulti * 100) + "%) [press 3]"), 200, 120 + (openupgrades1 * 20 + openupgrades2 * 20));
  }
  if (openupgrades4 == 1) {
    text("Additional 4% attack damage (" + (Math.round(dmmulti * 100) + "%) [press 4]"), 200, 120 + (openupgrades1 * 20 + (openupgrades2 * 20 + openupgrades3 * 20)));
  }
  if (openupgrades5 == 1) {
    text("Additional 9% stamina regeneration (" + (Math.round((extrastaminaregen + 1) * 100) + "%) [press 5]"), 200, 120 + ((openupgrades1 * 20 + openupgrades2 * 20) + (openupgrades3 * 20 + openupgrades4 * 20)));
  }
}
function upgrade_randomizer() {
  openupgrades1 = randomNumber(0, 1);
  openupgrades2 = randomNumber(0, 1);
  openupgrades3 = randomNumber(0, 1);
  openupgrades4 = randomNumber(0, 1);
  openupgrades5 = randomNumber(0, 1);
}
function floors() {
  //drops
  if (fl == 30) {
    upgrades = 0;
  }
  if (upgrades >= 1 && floornpcs == 0) {
    upgrade();
  }
  if (nerd1hp == 0 && nerd1loottable == 0) {
    nerd1loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (nerd1loottable >= 1 && nerd1loottable <= 10) {
      ultimate = 1;
    }
    if (randomNumber(1, attacks) == 1) {
      if (attacks < 5) {
        attacks = attacks + 1;
      } else {
        coins = coins + randomNumber(25, 40);
      }
    } else {
      if (nerd1loottable >= 1 && nerd1loottable <= 100) {
        coins = coins + randomNumber(25, 40);
      }
    }
    nerd1loottable = -1;
  }
  if (skeleton1hp == 0 && skeleton1loottable == 0) {
    skeleton1loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (skeleton1loottable >= 1 && skeleton1loottable <= 100) {
      coins = coins + randomNumber(5, 10);
    }
    skeleton1loottable = -1;
  }
  if (skeleton2hp == 0 && skeleton2loottable == 0) {
    skeleton2loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (skeleton2loottable >= 1 && skeleton2loottable <= 100) {
      coins = coins + randomNumber(5, 10);
    }
    skeleton2loottable = -1;
  }
  if (sabillon1hp == 0 && sabillon1loottable == 0) {
    sabillon1loottable = randomNumber(1, 100);
    if (sabillon1loottable >= 1 && sabillon1loottable <= 50) {
      coins = coins + 69;
    }
    sabillon1loottable = -1;
  }
  if (blobhp == 0 && blobloottable == 0) {
    blobloottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    camera.zoom = 1;
    if (blobloottable >= 1 && blobloottable <= 100) {
      if (bossrush == 1) {
        coins = coins + randomNumber(40, 60);
      } else {
        coins = coins + randomNumber(80, 100);
      }
    }
    blobloottable = -1;
  }
  if (rock1hp == 0 && rock1loottable == 0) {
    rock1loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (rock1loottable >= 1 && rock1loottable <= 100) {
      coins = coins + randomNumber(5, 15);
    }
    rock1loottable = -1;
  }
  if (chomper1hp == 0 && chomper1loottable == 0) {
    chomper1loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (chomper1loottable >= 1 && chomper1loottable <= 100) {
      coins = coins + randomNumber(10, 20);
    }
    chomper1loottable = -1;
  }
  if (snowmanhp == 0 && snowmanloottable == 0) {
    snowmanloottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (snowmanloottable >= 1 && snowmanloottable <= 100) {
      if (bossrush == 1) {
        coins = coins + randomNumber(60, 75);
      } else {
        coins = coins + randomNumber(110, 150);
      }
    }
    snowmanloottable = -1;
  }
  if (sword1hp == 0 && sword1loottable == 0) {
    sword1loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (sword1loottable >= 1 && sword1loottable <= 100) {
      coins = coins + randomNumber(15, 25);
    }
    sword1loottable = -1;
  }
  if (emperorhp == 0 && emperorloottable == 0) {
    emperorloottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (emperorloottable >= 1 && emperorloottable <= 100) {
      if (bossrush == 1) {
        coins = coins + randomNumber(50, 65);
      } else {
        coins = coins + randomNumber(140, 180);
      }
    }
    emperorloottable = -1;
  }
  if (princess1hp == 0 && princess1loottable == 0) {
    princess1loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (princess1loottable >= 1 && princess1loottable <= 50) {
      coins = coins + randomNumber(25, 50);
    }
    princess1loottable = -1;
  }
  if (storytellerhp == 0 && storytellerloottable == 0) {
    storytellerloottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (storytellerloottable >= 1 && storytellerloottable <= 100) {
      if (bossrush == 1) {
        coins = coins + randomNumber(80, 100);
      } else {
        coins = coins + randomNumber(180, 240);
        clearclass();
        player1class = 3;
        stslain = 1;
      }
    }
    storytellerloottable = -1;
  }
  if (dragon1hp == 0 && dragon1loottable == 0) {
    dragon1loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (dragon1loottable >= 1 && dragon1loottable <= 100) {
      coins = coins + randomNumber(5, 10);
    }
    dragon1loottable = -1;
  }
  if (infernohp == 0 && infernoloottable == 0) {
    infernoloottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (infernoloottable >= 1 && infernoloottable <= 100) {
      if (bossrush == 1) {
        coins = coins + randomNumber(60, 75);
      } else {
        coins = coins + randomNumber(160, 200);
      }
    }
    infernoloottable = -1;
  }
  if (socp1hp == 0 && socp1loottable == 0) {
    socp1loottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (socp1loottable >= 1 && socp1loottable <= 100) {
      coins = coins + randomNumber(15, 30);
    }
    socp1loottable = -1;
  }
  if (cloudhp == 0 && cloudloottable == 0) {
    cloudloottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    cloud.scale = 0.01;
    if (cloudloottable >= 1 && cloudloottable <= 100) {
      if (bossrush == 1) {
        coins = coins + randomNumber(80, 100);
      } else {
        coins = coins + randomNumber(220, 260);
      }
    }
    cloudloottable = -1;
  }
  if (nerdhp == 0 && nerdloottable == 0) {
    nerdloottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    if (nerdloottable >= 1 && nerdloottable <= 100) {
      coins = coins + 300;
    }
    nerdloottable = -1;
  }
  if (champhp == 0 && champloottable == 0) {
    champloottable = randomNumber(1, 100);
    floornpcs = floornpcs - 1;
    champatk.rotation = 0;
    champatk.alpha = 1;
    if (champloottable >= 1 && champloottable <= 100) {
      coins = coins + (100 + fl * 10);
      champion = 1;
    }
    champloottable = -1;
  }
  //Floor bg n stuff
  if (floornpcs == 0) {
    sabillon.collide(iwalls);
    if (upgrades == 0) {
      portal.y = iwall4.y - 105 * (1 + finalboss * 0.52);
      if (fl == 1) {
        portal.x = 170;
      } else {
        portal.x = 200;
      }
    }
    if (bgm1t == 0) {
      portal.alpha = 1;
    } else {
      portal.alpha = 0.5;
    }
    if (keyWentDown("down") && (player1.isTouching(portal) && bgm1t == 0)) {
      if (storytellerfight == 1 && stslain == 1) {
        storytellerfight = 0;
      }
      floort = 2;
      if (champfight == 1) {
        champfight = 0;
        fl = flsave + 1;
      } else {
        fl = fl + 1;
      }
      regenamount = Math.round(player1maxhp * 0.15 + player1maxhp * extraregenmulti);
      upgrade_randomizer();
      retower_menu = 0;
      retower_button.x = 2000;
      fldecor = randomNumber(1, 100);
      if (fl == 30) {
        fldecor = 100;
      }
      if (storytellerfight == 0 && fl == 14) {
        fldecor = 1;
      }
      if (fldecor >= 1 && fldecor <= 15) {
        misc.scale = 0.7;
      }
      if (fl % 5 == 0) {
        upgrades = randomNumber(1, 4);
      } else if ((bossrush == 1 && randomNumber(1, 100) > 50)) {
        upgrades = 1;
      } else if ((randomNumber(1, 100) > 67)) {
        floornpcs = 1;
      }
      if (fl == 30) {
        bg1.setAnimation("tower_wide_floor");
      } else {
        if (randomNumber(1, 2) == 1) {
          fltype = 1;
          bg1.setAnimation("tower_floors");
        } else {
          bg1.setAnimation("tower_floors_2");
          fltype = 2;
        }
      }
    }
  } else {
    portal.x = 1000;
    sabillon.x = 1000;
  }
  if (keyWentDown("down") && (player1.isTouching(misc) && fldecor == 101)) {
    floort = 2;
    bossrush = 1;
    if (champfight == 1) {
      champfight = 0;
      fl = flsave + 1;
    } else {
      fl = fl + 1;
    }
    regenamount = Math.round(player1maxhp * 0.15 + player1maxhp * extraregenmulti);
    upgrade_randomizer();
    fldecor = randomNumber(1, 100);
    if (fldecor >= 1 && fldecor <= 15) {
      misc.scale = 0.7;
    }
    if (randomNumber(1, 2) == 1) {
      fltype = 1;
      bg1.setAnimation("tower_floors");
    } else {
      fltype = 2;
      bg1.setAnimation("tower_floors_2");
    }
  }
  if (fldecor >= 1 && fldecor <= 15) {
    misc.x = 300;
    misc.y = 290;
    misc.setAnimation("shelf");
    misc.setCollider("rectangle", 32, 25, 20, 50);
    if (((fl != 10 && fl < 15) && stslain == 0) && (mouseWentDown("leftButton") && mousePressedOver(misc))) {
      storytellerfight = 1;
      misc.scale = misc.scale - 0.02;
    }
    if (misc.scale > 0 && misc.scale < 0.7) {
      misc.scale = misc.scale - 0.02;
      misc.scale = Math.round(misc.scale * 100) / 100;
    }
    if (misc.scale == 0) {
      fldecor = 100;
    }
  } else if ((fldecor == 100)) {
    misc.x = 1000;
  } else if ((fldecor == 101 && floornpcs == 0)) {
    misc.x = 280;
    misc.y = 335;
    misc.setAnimation("portal_red");
    misc.setCollider("rectangle", 0, 20, 30, 50);
    misc.scale = 1.2;
    if (misc.scale == 0) {
      fldecor = 100;
    }
  } else {
    misc.x = 1000;
  }
  //Floor mobs
  if (floort == 1) {
    sabillon1hp = 101;
  }
  if (fl != 30) {
    if (floornpcs == 0 && sabillon.x == 1000) {
      sabillon.x = 80;
      sabillon.y = 200;
      retower_button.x = 335;
    }
    if (sabillon1hp > 0) {
      npc_sabillon1();
    } else {
      sabillon1hp = 0;
      sabillon.x = 1000;
      sabillon1atk.x = 1000;
    }
  }
  if (bossrush == 0) {
    if (fl == 1) {
      nerd1_in_play();
      if (floort == 1) {
        floornpcs = 1;
        nerd1hp = 101;
      }
    }
    if (fl == 2) {
      platform1.y = 330;
      nerd1_in_play();
      skeleton1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        nerd1hp = 101;
        skeleton1hp = 101;
      }
    }
    if (fl == 3) {
      platform1.y = 500;
      nerd1_in_play();
      skeleton1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        nerd1hp = 101;
        skeleton1hp = 101;
      }
    }
    if (fl == 4) {
      platform1.y = 330;
      nerd1_in_play();
      skeleton1_in_play();
      skeleton2_in_play();
      if (floort == 1) {
        floornpcs = 3;
        nerd1hp = 101;
        skeleton1hp = 101;
        skeleton2hp = 101;
      }
    }
    if (fl == 5) {
      platform1.y = 500;
      blob_in_play();
      if (floort == 1) {
        floornpcs = 1;
        blobhp = 101;
      }
    }
    if (fl == 6) {
      platform1.y = 500;
      skeleton1_in_play();
      skeleton2_in_play();
      if (floort == 1) {
        floornpcs = 2;
        skeleton1hp = 101;
        skeleton2hp = 101;
      }
    }
    if (fl == 7) {
      platform1.y = 500;
      skeleton1_in_play();
      rock1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        skeleton1hp = 101;
        rock1hp = 101;
      }
    }
    if (fl == 8) {
      platform1.y = 500;
      nerd1_in_play();
      skeleton1_in_play();
      rock1_in_play();
      if (floort == 1) {
        floornpcs = 3;
        nerd1hp = 101;
        skeleton1hp = 101;
        rock1hp = 101;
      }
    }
    if (fl == 9) {
      platform1.y = 500;
      nerd1_in_play();
      rock1_in_play();
      chomper1_in_play();
      if (floort == 1) {
        floornpcs = 3;
        nerd1hp = 101;
        rock1hp = 101;
        chomper1hp = 101;
      }
    }
    if (fl == 10) {
      platform1.y = 500;
      if (storytellerfight == 1) {
        storyteller_in_play();
        dragon1_in_play();
        if (floort == 1) {
          floornpcs = 1;
          storytellerhp = 101;
        }
      } else {
        snowman_in_play();
        if (floort == 1) {
          floornpcs = 1;
          snowmanhp = 101;
        }
      }
    }
    if (fl == 11) {
      platform1.y = 500;
      skeleton1_in_play();
      chomper1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        skeleton1hp = 101;
        chomper1hp = 101;
      }
    }
    if (fl == 12) {
      platform1.y = 330;
      skeleton1_in_play();
      skeleton2_in_play();
      chomper1_in_play();
      if (floort == 1) {
        floornpcs = 3;
        skeleton1hp = 101;
        skeleton2hp = 101;
        chomper1hp = 101;
      }
    }
    if (fl == 13) {
      platform1.y = 330;
      skeleton1_in_play();
      rock1_in_play();
      chomper1_in_play();
      if (floort == 1) {
        floornpcs = 3;
        skeleton1hp = 101;
        rock1hp = 101;
        chomper1hp = 101;
      }
    }
    if (fl == 14) {
      platform1.y = 330;
      chomper1_in_play();
      sword1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        chomper1hp = 101;
        sword1hp = 101;
      }
    }
    if (fl == 15) {
      if (storytellerfight == 1) {
        platform1.y = 500;
        storyteller_in_play();
        dragon1_in_play();
        if (floort == 1) {
          floornpcs = 1;
          storytellerhp = 101;
        }
      } else {
        platform1.y = 330;
        skeleton1_in_play();
        skeleton2_in_play();
        sword1_in_play();
        emperor_in_play();
        if (floort == 1) {
          floornpcs = 1;
          emperorhp = 101;
        }
      }
    }
    if (fl == 16) {
      platform1.y = 500;
      princess1_in_play();
      skeleton1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        princess1hp = 101;
        skeleton1hp = 101;
      }
    }
    if (fl == 17) {
      platform1.y = 500;
      princess1_in_play();
      rock1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        princess1hp = 101;
        rock1hp = 101;
      }
    }
    if (fl == 18) {
      platform1.y = 330;
      princess1_in_play();
      chomper1_in_play();
      sword1_in_play();
      if (floort == 1) {
        floornpcs = 3;
        princess1hp = 101;
        chomper1hp = 101;
        sword1hp = 101;
      }
    }
    if (fl == 19) {
      platform1.y = 330;
      skeleton1_in_play();
      skeleton2_in_play();
      chomper1_in_play();
      sword1_in_play();
      princess1_in_play();
      if (floort == 1) {
        floornpcs = 5;
        skeleton1hp = 101;
        skeleton2hp = 101;
        chomper1hp = 101;
        sword1hp = 101;
        princess1hp = 101;
      }
    }
    if (fl == 20) {
      platform1.y = 500;
      inferno_in_play();
      if (floort == 1) {
        floornpcs = 1;
        infernohp = 101;
      }
    }
    if (fl == 21) {
      platform1.y = 500;
      socp1_in_play();
      if (floort == 1) {
        floornpcs = 1;
        socp1hp = 101;
      }
    }
    if (fl == 22) {
      platform1.y = 500;
      socp1_in_play();
      princess1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        princess1hp = 101;
        socp1hp = 101;
      }
    }
    if (fl == 23) {
      platform1.y = 500;
      skeleton1_in_play();
      rock1_in_play();
      chomper1_in_play();
      sword1_in_play();
      princess1_in_play();
      if (floort == 1) {
        floornpcs = 5;
        skeleton1hp = 101;
        rock1hp = 101;
        chomper1hp = 101;
        sword1hp = 101;
        princess1hp = 101;
      }
    }
    if (fl == 24) {
      platform1.y = 330;
      skeleton1_in_play();
      skeleton2_in_play();
      socp1_in_play();
      princess1_in_play();
      if (floort == 1) {
        floornpcs = 4;
        skeleton1hp = 101;
        skeleton2hp = 101;
        princess1hp = 101;
        socp1hp = 101;
      }
    }
    if (fl == 25) {
      platform1.y = 500;
      cloud_in_play();
      cloud1_in_play();
      cloud2_in_play();
      if (floort == 1) {
        floornpcs = 1;
        cloudhp = 101;
      }
    }
    if (fl == 26) {
      platform1.y = 500;
      socp1_in_play();
      princess1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        princess1hp = 101;
        socp1hp = 101;
      }
    }
    if (fl == 27) {
      platform1.y = 500;
      socp1_in_play();
      dragon1_in_play();
      if (floort == 1) {
        floornpcs = 2;
        socp1hp = 101;
        dragon1hp = 101;
      }
    }
    if (fl == 28) {
      platform1.y = 500;
      socp1_in_play();
      dragon1_in_play();
      chomper1_in_play();
      if (floort == 1) {
        floornpcs = 3;
        socp1hp = 101;
        dragon1hp = 101;
        chomper1hp = 101;
      }
    }
    if (fl == 29) {
      platform1.y = 500;
      socp1_in_play();
      dragon1_in_play();
      princess1_in_play();
      sword1_in_play();
      if (floort == 1) {
        floornpcs = 4;
        socp1hp = 101;
        dragon1hp = 101;
        princess1hp = 101;
        sword1hp = 101;
      }
    }
    if (fl == 30) {
      platform1.y = 1000;
      nerd_in_play();
      skeleton1_in_play();
      sword1_in_play();
      if (floort == 1) {
        floornpcs = 1;
        nerdhp = 101;
      }
    }
    if (champfight == 1) {
      platform1.y = 500;
      champion_in_play();
    }
    if (bossround == 1) {
      boss_in_play();
      if (floort == 1) {
        floornpcs = 5;
        blobhp = 101;
        snowmanhp = 101;
        emperorhp = 101;
        infernohp = 101;
        cloudhp = 101;
        nerd1loottable = -1;
        skeleton1loottable = -1;
        skeleton2loottable = -1;
        rock1loottable = -1;
        chomper1loottable = -1;
        princess1loottable = -1;
        socp1loottable = -1;
        dragon1loottable = -1;
        storytellerloottable = -1;
        nerd1hp = 0;
        skeleton1hp = 0;
        skeleton2hp = 0;
        rock1hp = 0;
        chomper1hp = 0;
        princess1hp = 0;
        socp1hp = 0;
        dragon1hp = 0;
        storytellerhp = 0;
      }
    }
  }
  if (bossrush == 1) {
    boss_in_play();
    if (floort == 1) {
      br();
      floornpcs = 1;
    }
  }
  //Mob stats n stuff
  if (floort == 1) {
    if (nerd1hp == 101) {
      set_enem(nerd1, 350, 300, 0, 1);
      if (fl == 1) {
        nerd1hp = 50;
        nerd1maxhp = 50;
      } else {
        nerd1hp = 60 + 10 * fl;
        nerd1maxhp = 60 + 10 * fl;
      }
      nerd1combot = 0;
      nerd1attackt = 0;
      nerd1loottable = 0;
    }
    if (skeleton1hp == 101) {
      set_enem(skeleton1, 50, 300, 0, 1);
      skeleton1hp = 80 + 10 * fl;
      skeleton1maxhp = 80 + 10 * fl;
      skeleton1combot = 0;
      skeleton1attackt = 0;
      skeleton1loottable = 0;
      skeleton1name = randomNumber(1, 10);
    }
    if (skeleton2hp == 101) {
      if (fl <= 5) {
        skeleton2.x = 80;
      } else {
        skeleton2.x = 350;
      }
      skeleton2.y = 320;
      skeleton2.velocityX = 0;
      skeleton2.velocityY = 1;
      skeleton2hp = 80 + 10 * fl;
      skeleton2maxhp = 80 + 10 * fl;
      skeleton2combot = 0;
      skeleton2attackt = 0;
      skeleton2loottable = 0;
      skeleton2name = randomNumber(1, 10);
    }
    if (sabillon1hp == 101) {
      sabillon1hp = 1000;
      sabillon1maxhp = 1000;
      sabillon1combot = 0;
      sabillon1attackt = 0;
      sabillon1loottable = 0;
    }
    if (blobhp == 101) {
      set_enem(blob, 200, 350, 0, 1);
      blobhp = 450 + 50 * fl;
      blobmaxhp = 450 + 50 * fl;
      blobcombot = 0;
      blobattackt = 0;
      blobloottable = 0;
    }
    if (rock1hp == 101) {
      set_enem(rock1, 200, 350, 0, 1);
      rock1hp = 210 + fl * 15;
      rock1maxhp = 210 + fl * 15;
      rock1combot = 0;
      rock1attackt = 0;
      rock1loottable = 0;
    }
    if (chomper1hp == 101) {
      set_enem(chomper1, 300, 350, 0, 1);
      chomper1hp = 150 + fl * 15;
      chomper1maxhp = 150 + fl * 15;
      chomper1combot = 0;
      chomper1attackt = 0;
      chomper1loottable = 0;
    }
    if (snowmanhp == 101) {
      snowbody.x = 200;
      snowbody.y = 350;
      snowhead.x = 200;
      snowhead.y = 218;
      snowhat.x = 200;
      snowhat.y = 115;
      snowmanhp = 800 + fl * 50;
      snowmanmaxhp = 800 + fl * 50;
      snowmancombot = 0;
      snowmanattackt = 0;
      snowmanloottable = 0;
    }
    if (sword1hp == 101) {
      set_enem(sword1, 200, 50, 0, 1);
      sword1hp = 180 + fl * 10;
      sword1maxhp = 180 + fl * 10;
      sword1combot = 0;
      sword1attackt = 0;
      sword1loottable = 0;
    }
    if (emperorhp == 101) {
      set_enem(emperor, 350, 300, 0, 1);
      emperor.x = 310;
      emperor.y = 280;
      emperor.velocityX = 0;
      emperor.velocityY = 1;
      emperorhp = 850 + fl * 50;
      emperormaxhp = 850 + fl * 50;
      emperorcombot = 0;
      emperorattackt = 0;
      emperorloottable = 0;
    }
    if (princess1hp == 101) {
      set_enem(princess1, 310, 280, 0, 1);
      princess1hp = 140 + fl * 10;
      princess1maxhp = 140 + fl * 10;
      princess1combot = 0;
      princess1attackt = 0;
      princess1loottable = 0;
    }
    if (storytellerhp == 101) {
      set_enem(storyteller, 310, 280, 0, 1);
      storytellerhp = 750 + fl * 50;
      storytellermaxhp = 750 + fl * 50;
      storytellercombot = 0;
      storytellerattackt = 0;
      storytellerloottable = 0;
    }
    if (dragon1hp == 101) {
      set_enem(dragon1, 90, 280, 0, 1);
      dragon1hp = 100 + fl * (15 + bloodtower * 5);
      dragon1maxhp = 100 + fl * (15 + bloodtower * 5);
      dragon1combot = 0;
      dragon1attackt = 0;
      dragon1loottable = 0;
    }
    if (infernohp == 101) {
      set_enem(inferno, 350, 300, 0, 1);
      infernohp = 600 + fl * 50;
      infernomaxhp = 600 + fl * 50;
      infernocombot = 0;
      infernoattackt = 0;
      infernoloottable = 0;
    }
    if (socp1hp == 101) {
      set_enem(socp1, 350, 300, 0, 1);
      socp1hp = 100 + fl * (10 + bloodtower * 5);
      socp1maxhp = 100 + fl * (10 + bloodtower * 5);
      socp1combot = 0;
      socp1attackt = 0;
      socp1loottable = 0;
    }
    if (cloudhp == 101) {
      set_enem(cloud1, 350, 300, 0, 1);
      cloudhp = 900 + fl * 80;
      cloudmaxhp = 900 + fl * 80;
      cloud1hp = 100 + fl * 10;
      cloud1maxhp = 100 + fl * 10;
      cloudcombot = 0;
      cloudattackt = 0;
      cloudloottable = 0;
    }
    if (nerdhp == 101) {
      set_enem(nerd, 350, 300, 0, 1);
      nerdhp = 2000 + 50 * fl;
      nerdmaxhp = 2000 + 50 * fl;
      nerdclass = 0;
      nerdcombot = 0;
      nerdattackt = 0;
      nerdattackt2 = 0;
      nerdloottable = 0;
    }
    if (champhp == 101) {
      set_enem(champ, 350, 300, 0, 1);
      champhp = 750 + 75 * fl;
      champmaxhp = 750 + 75 * fl;
      champclass = 0;
      champcombot = 0;
      champattackt = 0;
      champattackt2 = 0;
      champloottable = 0;
    }
  }
  if (floort >= 1) {
    floort = floort - 1;
  }
}
function set_enem(enemy, x, y, vX, vY) {
  enemy.x = x;
  enemy.y = y;
  enemy.velocityX = vX;
  enemy.velocityY = vY;
}
function clearclass() {
  player1attacksp = 0;
  baseattackt = 0;
  attack1t = 0;
  attack2t = 0;
  attack3t = 0;
  attack4t = 0;
  ultt = 0;
  player1combot = 0;
  player1attackt = 0;
  weapon1.x = 10000;
  weapon2.x = 10000;
  weapon1.rotation = 0;
  weapon2.rotation = 0;
  player1.tint = "white";
  weapon1.tint = "white";
  weapon2.tint = "white";
  weapon1.alpha = 1;
  weapon2.alpha = 1;
  player1.alpha = 1;
}
function br() {
  blobhp = 0;
  snowmanhp = 0;
  emperorhp = 0;
  infernohp = 0;
  cloudhp = 0;
  storytellerhp = 0;
  blobloottable = -1;
  snowmanloottable = -1;
  emperorloottable = -1;
  infernoloottable = -1;
  cloudloottable = -1;
  storytellerloottable = -1;
  if (randomNumber(1, 6) == 1) {
    blobhp = 101;
    blobloottable = 0;
    if (lastboss == 1) {
      blobhp = 0;
      blobloottable = -1;
    }
  }
  if (randomNumber(1, 6) == 1) {
    snowmanhp = 101;
    snowmanloottable = 0;
    if (lastboss == 2) {
      snowmanhp = 0;
      snowmanloottable = -1;
    }
  }
  if (randomNumber(1, 6) == 1) {
    emperorhp = 101;
    emperorloottable = 0;
    if (lastboss == 3) {
      emperorhp = 0;
      emperorloottable = -1;
    }
  }
  if (randomNumber(1, 6) == 1) {
    infernohp = 101;
    infernoloottable = 0;
    if (lastboss == 4) {
      infernohp = 0;
      infernoloottable = -1;
    }
  }
  if (randomNumber(1, 6) == 1) {
    cloudhp = 101;
    cloudloottable = 0;
    if (lastboss == 5) {
      cloudhp = 0;
      cloudloottable = -1;
    }
  }
  if (randomNumber(1, 6) == 1) {
    storytellerhp = 101;
    storytellerloottable = 0;
    if (lastboss == 6) {
      storytellerhp = 0;
      storytellerloottable = -1;
    }
  }
  if (Math.round((((blobhp + snowmanhp) + (emperorhp + infernohp)) + (cloudhp + storytellerhp)) / 101) != 1) {
    br();
    floornpcs = 1;
  }
  if (blobhp == 101) {
    lastboss = 1;
  } else if ((snowmanhp == 101)) {
    lastboss = 2;
  } else if (emperorhp == 101) {
    lastboss = 3;
  } else if (infernohp == 101) {
    lastboss = 4;
  } else if (cloudhp == 101) {
    lastboss = 5;
  } else if (storytellerhp == 101) {
    lastboss = 6;
  }
  nerd1loottable = -1;
  skeleton1loottable = -1;
  skeleton2loottable = -1;
  rock1loottable = -1;
  chomper1loottable = -1;
  princess1loottable = -1;
  socp1loottable = -1;
  dragon1loottable = -1;
  nerd1hp = 0;
  skeleton1hp = 0;
  skeleton2hp = 0;
  rock1hp = 0;
  chomper1hp = 0;
  princess1hp = 0;
  socp1hp = 0;
  dragon1hp = 0;
  floornpcs = 1;
}
function clearfl() {
  fldecor = randomNumber(1, 100);
  if (fldecor >= 1 && fldecor <= 15) {
    misc.scale = 0.7;
  }
  if (fl == 30) {
    bg1.setAnimation("tower_wide_floor");
  } else {
    if (randomNumber(1, 2) == 1) {
      bg1.setAnimation("tower_floors");
    } else {
      bg1.setAnimation("tower_floors_2");
    }
  }
  nerd1.x = 1000;
  skeleton1.x = 1000;
  skeleton2.x = 1000;
  blob.x = 1000;
  rock1.x = 1000;
  chomper1.x = 1000;
  snowhead.x = 1000;
  snowhat.x = 1000;
  snowbody.x = 1000;
  sword1.x = 1000;
  storyteller.x = 1000;
  emperor.x = 1000;
  princess1.x = 1000;
  inferno.x = 1000;
  socp1.x = 1000;
  cloud.x = 1000;
  cloud1.x = 1000;
  cloud2.x = 1000;
  dragon1.x = 1000;
  nerd.x = 1000;
  blobloottable = -1;
  snowmanhp = 0;
  snowmanloottable = -1;
  storytellerhp = 0;
  storytellerloottable = -1;
  emperorhp = 0;
  emperorloottable = -1;
  infernohp = 0;
  infernoloottable = -1;
  cloudhp = 0;
  cloudloottable = -1;
  nerdhp = 0;
  nerdloottable = -1;
  nerd1loottable = -1;
  skeleton1loottable = -1;
  skeleton2loottable = -1;
  rock1loottable = -1;
  chomper1loottable = -1;
  sword1loottable = -1;
  princess1loottable = -1;
  socp1loottable = -1;
  dragon1loottable = -1;
  nerd1hp = 0;
  skeleton1hp = 0;
  skeleton2hp = 0;
  rock1hp = 0;
  chomper1hp = 0;
  sword1hp = 0;
  princess1hp = 0;
  socp1hp = 0;
  dragon1hp = 0;
}
function boss_in_play() {
  blob_in_play();
  snowman_in_play();
  emperor_in_play();
  skeleton1_in_play();
  skeleton2_in_play();
  sword1_in_play();
  storyteller_in_play();
  dragon1_in_play();
  inferno_in_play();
  cloud_in_play();
  cloud1_in_play();
  cloud2_in_play();
  if (blobhp > 0) {
    platform1.y = 500;
  }
  if (snowmanhp > 0) {
    platform1.y = 500;
  }
  if (emperorhp > 0) {
    platform1.y = 330;
  }
  if (storytellerhp > 0) {
    platform1.y = 500;
  }
  if (infernohp > 0) {
    platform1.y = 500;
  }
  if (cloudhp > 0) {
    platform1.y = 500;
  }
}
function nerd1_in_play() {
  if (nerd1hp > 0) {
    npc_nerd1();
  } else {
    nerd1hp = 0;
    nerd1.x = 1000;
    nerd1atk.x = 1000;
  }
}
function skeleton1_in_play() {
  if (skeleton1hp > 0) {
    npc_skeleton1();
  } else {
    skeleton1hp = 0;
    skeleton1.x = 1000;
    skeleton1atk.x = 1000;
  }
}
function skeleton2_in_play() {
  if (skeleton2hp > 0) {
    npc_skeleton2();
  } else {
    skeleton2hp = 0;
    skeleton2.x = 1000;
    skeleton2atk.x = 1000;
  }
}
function blob_in_play() {
  if (blobhp > 0) {
    npc_blob();
  } else {
    blobhp = 0;
    blob.x = 1000;
  }
}
function rock1_in_play() {
  if (rock1hp > 0) {
    npc_rock1();
  } else {
    rock1hp = 0;
    rock1.x = 1000;
  }
}
function chomper1_in_play() {
  if (chomper1hp > 0) {
    npc_chomper1();
  } else {
    chomper1hp = 0;
    chomper1.x = 1000;
  }
}
function snowman_in_play() {
  if (snowmanhp > 0) {
    npc_snowman();
  } else {
    snowmanhp = 0;
    snowbody.x = 1000;
    snowhead.x = 1000;
    snowhat.x = 1000;
  }
}
function sword1_in_play() {
  if (sword1hp > 0) {
    npc_sword1();
  } else {
    sword1hp = 0;
    sword1.x = 1000;
  }
}
function emperor_in_play() {
  if (emperorhp > 0) {
    npc_emperor();
  } else {
    emperorhp = 0;
    skeleton1hp = 0;
    skeleton2hp = 0;
    sword1hp = 0;
    emperor.x = 1000;
  }
}
function princess1_in_play() {
  if (princess1hp > 0) {
    npc_princess1();
  } else {
    princess1hp = 0;
    princess1.x = 1000;
    princess1atk.x = 1000;
  }
}
function storyteller_in_play() {
  if (storytellerhp > 0) {
    npc_storyteller();
  } else {
    storytellerhp = 0;
    dragon1hp = 0;
    storyteller.x = 1000;
    storytelleratk1.x = 1000;
  }
}
function dragon1_in_play() {
  if (dragon1hp > 0) {
    npc_dragon1();
  } else {
    dragon1hp = 0;
    dragon1.x = 1000;
    dragon1atk.x = 1000;
  }
}
function inferno_in_play() {
  if (infernohp > 0) {
    npc_inferno();
  } else {
    infernohp = 0;
    inferno.x = 1000;
    infernoatk.x = 1000;
  }
}
function socp1_in_play() {
  if (socp1hp > 0) {
    npc_socp1();
  } else {
    socp1hp = 0;
    socp1.x = 1000;
    socp1atk.x = 1000;
  }
}
function cloud_in_play() {
  if (cloudhp > 0) {
    npc_cloud();
  } else {
    cloudhp = 0;
    cloud1hp = 0;
    cloud2hp = 0;
    cloud.x = 1000;
    cloudatk.x = 1000;
  }
}
function cloud1_in_play() {
  if (cloud1hp > 0) {
    npc_cloud1();
  } else {
    cloud1hp = 0;
    cloud1.x = 1000;
    cloud1atk.x = 1000;
  }
}
function cloud2_in_play() {
  if (cloud2hp > 0) {
    npc_cloud2();
  } else {
    cloud2hp = 0;
    cloud2.x = 1000;
    cloud2atk.x = 1000;
  }
}
function nerd_in_play() {
  if (nerdhp > 0) {
    npc_nerd();
  } else {
    nerdhp = 0;
    nerd.x = 1000;
    nerdatk.x = 1000;
    nerdatk2.x = 1000;
  }
}
function champion_in_play() {
  if (champhp > 0) {
    npc_champion();
  } else {
    champhp = 0;
    champ.x = 1000;
    champatk.x = 1000;
  }
}
function npc_nerd1() {
  nerd1.setAnimation("nerd");
  nerd1atk.setAnimation("punch");
  nerd1.scale = 0.5;
  nerd1atk.scale = 0.5;
  nerd1.collide(iwalls);
  if (!(nerd1.velocityY > 0 && nerd1combot >= 1)) {
    nerd1.velocityY = nerd1.velocityY + 0.65;
  } else {
    nerd1combot = nerd1combot - 1;
    nerd1.velocityY = 0;
  }
  if (nerd1attackt == 5 && bloodtower == 1) {
    nerd1attackt = 15;
  }
  if (nerd1attackt >= 40 && nerd1attackt <= 46) {
    nerd1attackt = nerd1attackt + 1;
    nerd1atk.y = nerd1.y;
    nerd1atk.x = nerd1.x + (nerd1attackt - 40) * (4 * nerd1dir);
    nerd1atk.mirrorX(nerd1dir);
    nerd1.pause();
    if (nerd1combot == 1 && bloodtower == 0) {
      nerd1atk.x = 1000;
      nerd1attackt = 0;
    }
    if (nerd1atk.isTouching(player1)) {
      player1.velocityX = player1.velocityX + 1.5 * nerd1dir;
      player1hp = player1hp - 3 * npcdmgmulti;
    }
  } else {
    if (player1.x > nerd1.x) {
      nerd1dir = 1;
    } else {
      nerd1dir = -1;
    }
    nerd1.mirrorX(nerd1dir);
    if ((nerd1hp != nerd1maxhp || bloodtower == 1) && nerd1combot == 0) {
      nerd1.x = nerd1.x + nerd1dir * (1.25 + bloodtower);
      nerd1attackt = nerd1attackt + 1;
      nerd1.play();
    } else {
      nerd1.pause();
    }
  }
  if (nerd1attackt >= 47) {
    nerd1atk.x = 1000;
    nerd1attackt = 0;
  }
  if (nerd1hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(nerd1.x - 10, nerd1.y - 43, 23, 2);
    fill("white");
    text("- Nerd -", nerd1.x + 1.5, nerd1.y - 45.5);
    rect(nerd1.x - 10, nerd1.y - 43, 23 * (nerd1hp / nerd1maxhp), 2);
  }
}
function npc_skeleton1() {
  skeleton1.setAnimation("skeleton");
  skeleton1.scale = 0.5;
  skeleton1atk.scale = 0.25;
  skeleton1atk.rotationSpeed = 15;
  skeleton1.collide(iwalls);
  if (!(skeleton1.velocityY > 0 && skeleton1combot >= 1)) {
    skeleton1.velocityY = skeleton1.velocityY + 0.65;
  } else {
    skeleton1combot = skeleton1combot - 1;
    skeleton1.velocityY = 0;
  }
  if (skeleton1attackt == 5 && bloodtower == 1) {
    skeleton1attackt = 20;
  }
  if (skeleton1attackt == 41) {
    skeleton1atk.x = skeleton1.x;
    skeleton1atk.y = skeleton1.y;
    skeleton1atk.velocityX = 0;
    skeleton1atk.velocityY = 0;
    if (randomNumber(1, 12) == 1) {
      skeleton1atk.setAnimation("trumpet");
    } else {
      skeleton1atk.setAnimation("bone");
    }
  }
  if (skeleton1attackt >= 41 && skeleton1attackt <= 70) {
    skeleton1attackt = skeleton1attackt + 1;
    skeleton1atk.x = skeleton1atk.x + (5 + 3 * bloodtower) * skeleton1dir;
    skeleton1atk.mirrorX(skeleton1dir);
    if (skeleton1atk.isTouching(player1)) {
      skeleton1atk.x = 1000;
      player1.velocityX = player1.velocityX + 5 * skeleton1dir;
      player1hp = player1hp - 16 * npcdmgmulti;
      skeleton1attackt = 0;
    }
  } else {
    if (player1.x > skeleton1.x) {
      skeleton1dir = 1;
    } else {
      skeleton1dir = -1;
    }
    skeleton1.mirrorX(skeleton1dir);
    if (skeleton1combot == 0) {
      skeleton1.x = skeleton1.x + skeleton1dir * 0.9;
      skeleton1attackt = skeleton1attackt + 1;
      skeleton1.play();
    } else {
      skeleton1.pause();
    }
  }
  if (skeleton1attackt >= 71) {
    skeleton1atk.x = 1000;
    skeleton1attackt = 0;
  }
  if (skeleton1hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(skeleton1.x - 13, skeleton1.y - 43, 23, 2);
    fill("white");
    if (skeleton1name == 1) {
      text("- Skelly -", skeleton1.x - 1, skeleton1.y - 45.5);
    } else {
      text("- Skeleton -", skeleton1.x - 1, skeleton1.y - 45.5);
    }
    rect(skeleton1.x - 13, skeleton1.y - 43, 23 * (skeleton1hp / skeleton1maxhp), 2);
  }
}
function npc_skeleton2() {
  skeleton2.setAnimation("skeleton");
  skeleton2.scale = 0.5;
  skeleton2atk.scale = 0.25;
  skeleton2atk.rotationSpeed = 15;
  skeleton2.collide(iwalls);
  if (!(skeleton2.velocityY > 0 && skeleton2combot >= 1)) {
    skeleton2.velocityY = skeleton2.velocityY + 0.65;
  } else {
    skeleton2combot = skeleton2combot - 1;
    skeleton2.velocityY = 0;
  }
  if (skeleton2attackt == 5 && bloodtower == 1) {
    skeleton2attackt = 20;
  }
  if (skeleton2attackt == 41) {
    skeleton2atk.x = skeleton2.x;
    skeleton2atk.y = skeleton2.y;
    skeleton2atk.velocityX = 0;
    skeleton2atk.velocityY = 0;
    if (randomNumber(1, 12) == 1) {
      skeleton2atk.setAnimation("trumpet");
    } else {
      skeleton2atk.setAnimation("bone");
    }
  }
  if (skeleton2attackt >= 41 && skeleton2attackt <= 70) {
    skeleton2attackt = skeleton2attackt + 1;
    skeleton2atk.x = skeleton2atk.x + (5 + 3 * bloodtower) * skeleton2dir;
    skeleton2atk.mirrorX(skeleton2dir);
    if (skeleton2atk.isTouching(player1)) {
      skeleton2atk.x = 1000;
      player1.velocityX = player1.velocityX + 5 * skeleton2dir;
      player1hp = player1hp - 16 * npcdmgmulti;
      skeleton2attackt = 0;
    }
  } else {
    if (player1.x > skeleton2.x) {
      skeleton2dir = 1;
    } else {
      skeleton2dir = -1;
    }
    skeleton2.mirrorX(skeleton2dir);
    if (skeleton2combot == 0) {
      skeleton2.x = skeleton2.x + skeleton2dir * 1.25;
      skeleton2attackt = skeleton2attackt + 1;
      skeleton2.play();
    } else {
      skeleton2.pause();
    }
  }
  if (skeleton2attackt >= 71) {
    skeleton2atk.x = 1000;
    skeleton2attackt = 0;
  }
  if (skeleton2hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(skeleton2.x - 10, skeleton2.y - 43, 23, 2);
    fill("white");
    if (skeleton2name == 1) {
      text("- Skelly -", skeleton2.x + 0.5, skeleton2.y - 45.5);
    } else {
      text("- Skeleton -", skeleton2.x + 0.5, skeleton2.y - 45.5);
    }
    rect(skeleton2.x - 10, skeleton2.y - 43, 23 * (skeleton2hp / skeleton2maxhp), 2);
  }
}
function npc_sabillon1() {
  sabillon1atk.scale = 2.5;
  if (sabillon.x != 1000) {
    if (sabillon1combot == 0) {
      sabillon.velocityY = sabillon.velocityY + 0.65;
    } else {
      sabillon1combot = sabillon1combot - 1;
      sabillon.velocityY = 0;
    }
  } else {
    sabillon.velocityY = 0;
  }
  if (sabillon1attackt == 40) {
    sabillon1atk.setFrame(0);
  }
  if (sabillon1attackt >= 40 && sabillon1attackt <= 44) {
    sabillon1atk.rotation = 90 + sabillon1dir * -90;
    sabillon1atk.setAnimation("sabilloncharge");
    sabillon1atk.y = sabillon.y;
    sabillon1atk.x = sabillon.x;
  }
  if (sabillon1attackt >= 45 && sabillon1attackt <= 75) {
    sabillon1attackt = sabillon1attackt + 1;
    sabillon1atk.setAnimation("sabillonlaser");
    sabillon1atk.y = sabillon.y + 9;
    sabillon1atk.x = sabillon.x;
    sabillon1atk.rotation = 90 + sabillon1dir * -90;
    if (sabillon1atk.isTouching(player1)) {
      player1.velocityX = player1.velocityX + 3 * sabillon1dir;
      player1hp = player1hp - 2 * npcdmgmulti;
    }
  } else {
    if (player1.x > sabillon.x) {
      sabillon1dir = 1;
    } else {
      sabillon1dir = -1;
    }
    if (sabillon1hp < sabillon1maxhp * 0.5 && sabillon1combot == 0) {
      sabillon1attackt = sabillon1attackt + 1;
    } else {
      sabillon1atk.x = 1000;
      if (player1.isTouching(sabillon)) {
        if (keyWentDown("down")) {
          marketopen = marketopen + 1;
        }
      } else {
        marketopen = 0;
      }
      if (marketopen > 1) {
        marketopen = 0;
      }
      if (marketopen == 1) {
        noStroke();
        if (fl > 4 || bossrush == 1) {
          fill("gray");
          rect(45, 120, 310, 190);
          fill("lightgray");
          rect(50, 125, 300, 180);
        } else {
          fill("gray");
          rect(45, 120, 310, 160);
          fill("lightgray");
          rect(50, 125, 300, 150);
        }
        textSize(15);
        fill("white");
        text("El Sabillon Shop", 200, 145);
        textSize(12);
        text("[Press 1] Class change: Brawler - 50 coins", 200, 165);
        text("[Press 2] Class change: Shadow - 50 coins", 200, 180);
        text("[Press 3] Class change: Magic - 50 coins", 200, 195);
        text("[Press 4] Add 1 attack - 75 coins", 200, 210);
        if (coins / healpricemulti >= player1maxhp - player1hp) {
          text(("[Press 5] Heal (" + (healpricemulti + " coin : 1 hp) - ")) + (Math.round((player1maxhp - player1hp) * healpricemulti) + " coins"), 200, 225);
        } else {
          text(("[Press 5] Heal (" + (healpricemulti + " coin : 1 hp) - ")) + (coins + " coins"), 200, 225);
        }
        text("[Press 6] Add ultimate attack - 225 coins", 200, 240);
        text("[Press 7] Adds a halo - 350 coins", 200, 255);
        if (fl >= 5) {
          if (champfight == 0) {
            text("[Press 8] Champion Duel - " + ((50 + fl * 5) + " coins"), 200, 270);
          } else {
            text("Come back next floor", 200, 270);
          }
          if (player1class == 2 && blessedt > 0) {
            text("[Press 9] Draconic magic - 175 coins", 200, 285);
          } else {
            text("Requires dragon's blessing + magic class", 200, 285);
          }
        }
        healpricemulti = Math.round(healpricemulti * 10) / 10;
        if (mouseWentDown("leftButton") && mousePressedOver(sabillon)) {
          sabillonclick++;
          if (healpricemulti > 0.7) {
            healpricemulti = healpricemulti - 0.1;
          }
        }
        if (healpricemulti == 0.9) {
          text("Pappi if you touch me like that ima have to give you a 10% heal discount", 90, 330, 200);
        }
        if (healpricemulti == 0.8) {
          text("Alright fine, I'll make it 20%", 90, 330, 200);
        }
        if (healpricemulti == 0.7) {
          text("Holy bananas! 30% is the most I'll do", 110, 330, 120);
        }
        fill("yellow");
        if (fl > 4 || bossrush == 1) {
          text("Your coins: " + coins, 200, 300);
        } else {
          text("Your coins: " + coins, 200, 270);
        }
        if (coins >= 50) {
          if (keyWentDown("1") && player1class != 0) {
            player1class = 0;
            clearclass();
            coins = coins - 50;
          }
          if (keyWentDown("2") && player1class != 1) {
            player1class = 1;
            clearclass();
            coins = coins - 50;
          }
          if (keyWentDown("3") && player1class != 2) {
            player1class = 2;
            clearclass();
            coins = coins - 50;
          }
        }
        if (keyWentDown("4") && (attacks < 5 && coins >= 75)) {
          attacks = attacks + 1;
          coins = coins - 75;
        }
        if (coins / healpricemulti >= player1maxhp - player1hp) {
          if (keyWentDown("5") && player1hp != player1maxhp) {
            coins = coins - Math.round(healpricemulti * (player1maxhp - player1hp));
            player1hp = player1maxhp;
          }
        } else {
          if (keyWentDown("5") && player1hp != player1maxhp) {
            player1hp = player1hp + Math.round(coins / healpricemulti);
            coins = 0;
          }
        }
        if (keyWentDown("6") && (ultimate == 0 && coins >= 225)) {
          ultimate = 1;
          coins = coins - 225;
        }
        if (keyWentDown("7") && (revive == 0 && coins >= 350)) {
          revive = 1;
          coins = coins - 350;
        }
        if (fl > 4 || bossrush == 1) {
          if ((keyWentDown("8") && champfight == 0) && coins >= 50 + fl * 5) {
            champfight = 1;
            flsave = fl;
            champ.x = 350;
            champ.y = 300;
            champ.velocityX = 0;
            champ.velocityY = 1;
            champhp = 750 + 75 * fl;
            champmaxhp = 750 + 75 * fl;
            champclass = 0;
            champcombot = 0;
            champattackt = 0;
            champattackt2 = 0;
            champloottable = 0;
            floornpcs = 1;
            coins = coins - (50 + fl * 5);
          }
          if ((keyWentDown("9") && coins >= 175) && (player1class == 2 && blessedt > 0)) {
            player1class = 4;
            clearclass();
            coins = coins - 175;
          }
        }
      }
    }
  }
  if (sabillon1attackt >= 76) {
    sabillon1atk.x = 1000;
    sabillon1attackt = 0;
  }
  if (sabillon1hp > 0) {
    strokeWeight(0.5);
    stroke("gray");
    textSize(6);
    fill("silver");
    rect(sabillon.x - 10, sabillon.y - 43, 23, 2);
    fill("white");
    text("- Sabillon -", sabillon.x + 1.5, sabillon.y - 45.5);
    rect(sabillon.x - 10, sabillon.y - 43, 23 * (sabillon1hp / sabillon1maxhp), 2);
  }
}
function npc_blob() {
  if (!(blobattackt >= 51 && blobattackt <= 200)) {
    blob.collide(iwalls);
  }
  if (!(blob.velocityY > 0 && blobcombot >= 1)) {
    blob.velocityY = blob.velocityY + 0.65;
  } else {
    blobcombot = blobcombot - 1;
    blob.velocityY = 0;
  }
  if (blobattackt == 40) {
    blob.velocityY = -15;
  }
  if (blobattackt >= 48 && blobattackt <= 200) {
    blob.scale = 0.85;
    blob.setAnimation("blobattack");
    blob.setCollider("circle");
    blob.mirrorX(blobdir);
    blob.collide(iwall1);
    blob.collide(iwall2);
    if (blob.isTouching(iwall4)) {
      camera.zoom = 0.96;
      if (bloodtower == 1) {
        blob.velocityY = randomNumber(-30, -15);
      } else {
        blob.velocityY = -15;
      }
    } else {
      camera.zoom = 1;
    }
    blob.rotation = blob.rotation + 14.4 * blobdir;
    if (blobdir == 0) {
      blobdir = 1;
    }
    if (blob.isTouching(iwall1) || blob.isTouching(iwall2)) {
      blobdir = blobdir * -1;
    }
    blob.x = blob.x + 5 * blobdir;
    if (bloodtower == 1) {
      blob.velocityY = blob.velocityY + 0.65;
    }
    blobattackt = blobattackt + 1;
    if (blobcombot == 1) {
      blobattackt = 0;
    }
    if (blob.isTouching(player1)) {
      if (blob.x > player1.x) {
        player1.velocityX = player1.velocityX - 8;
      } else {
        player1.velocityX = player1.velocityX + 8;
      }
      player1hp = player1hp - 6 * npcdmgmulti;
      if (bloodtower == 1) {
        player1hp = player1hp - 0.5 * Math.abs(blob.velocityY);
      }
    }
  } else {
    camera.zoom = 1;
    blob.setAnimation("blob");
    blob.setCollider("rectangle");
    blob.mirrorX(blobdir);
    blob.rotation = 0;
    blob.scale = 0.5;
    if (randomNumber(1, 30) == 1 || (blob.isTouching(iwall1) || blob.isTouching(iwall2))) {
      if (randomNumber(1, 4) == 1) {
        blobdir = 0;
      } else {
        if (blobdir == 0) {
          blobdir = 1;
        } else {
          blobdir = blobdir * -1;
        }
      }
    }
    if (blobhp != blobmaxhp && blobcombot == 0) {
      blobattackt = blobattackt + 1;
      blob.x = blob.x + blobdir * 1.25;
    } else {
      blob.setAnimation("blob");
    }
    if (blobhp == blobmaxhp) {
      blob.x = blob.x + blobdir * 1.25;
    }
  }
  if (blobattackt >= 300) {
    blobattackt = 0;
  }
  if (blobhp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(blob.x - 10, blob.y - 43, 23, 2);
    fill("white");
    text("- The Blob -", blob.x + 1.5, blob.y - 45.5);
    rect(blob.x - 10, blob.y - 43, 23 * (blobhp / blobmaxhp), 2);
    if (blobhp != blobmaxhp) {
      strokeWeight(2);
      textSize(14);
      fill("silver");
      rect(50, 60, 300, 8);
      fill("white");
      text("- The Blob -", 200, 50);
      if (blobattackt >= 51 && blobattackt <= 200) {
        fill("cyan");
      } else {
        fill("red");
      }
      rect(50, 60, 300 * (blobhp / blobmaxhp), 8);
    }
  }
}
function npc_rock1() {
  rock1.setAnimation("flying rock");
  rock1.setCollider("rectangle", 0, 5, 85, 60);
  rock1.scale = 0.75 + bloodtower * 0.25;
  if (!(rock1.velocityY > 0 && rock1combot >= 1)) {
    rock1.velocityY = rock1.velocityY + 0.65;
  } else {
    rock1combot = rock1combot - 1;
    rock1.velocityY = 0;
  }
  rock1.collide(iwalls);
  if (player1.x > rock1.x) {
    rock1dir = 1;
  } else {
    rock1dir = -1;
  }
  if (rock1attackt >= 30 && rock1attackt <= 70) {
    if (rock1attackt >= 30 && rock1attackt <= 40) {
      rock1.pointTo(player1.x, player1.y - 200);
      rock1.setSpeedAndDirection(10, rock1.rotation);
      rock1.rotation = 0.5;
    }
    if (rock1attackt >= 60 && rock1attackt <= 70) {
      if (rock1.rotation != 0) {
        rock1.y = rock1.y + (20 + 10 * bloodtower);
      }
      if (rock1.isTouching(player1)) {
        player1.y = player1.y + (20 + 10 * bloodtower);
        if (rock1.isTouching(iwall4) && rock1.rotation == 0.5) {
          player1.velocityX = player1.velocityX + 10 * rock1dir;
          player1hp = player1hp - 32 * npcdmgmulti;
          rock1.rotation = 0;
        }
      }
      if (rock1.isTouching(iwall4)) {
        rock1.rotation = 0;
      }
    } else {
      rock1.mirrorX(rock1dir);
    }
    rock1attackt = rock1attackt + 1;
  } else {
    if (rock1combot == 0) {
      rock1attackt = rock1attackt + 1;
    }
  }
  if (rock1attackt >= 120 - bloodtower * 20) {
    rock1attackt = 0;
  }
  if (rock1hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(rock1.x - 13, rock1.y - 43, 23, 2);
    fill("white");
    text("- Flying Rock -", rock1.x - 1, rock1.y - 45.5);
    rect(rock1.x - 13, rock1.y - 43, 23 * (rock1hp / rock1maxhp), 2);
  }
}
function npc_chomper1() {
  chomper1.setAnimation("chomper");
  chomper1.setCollider("rectangle", 0, 8, 85, 80);
  chomper1.scale = 0.8;
  chomper1.collide(iwalls);
  if (!(chomper1.velocityY > 0 && chomper1combot >= 1)) {
    chomper1.velocityY = chomper1.velocityY + 0.65;
  } else {
    chomper1combot = chomper1combot - 1;
    chomper1.velocityY = 0;
  }
  if (player1.x > chomper1.x) {
    chomper1dir = 1;
  } else {
    chomper1dir = -1;
  }
  if (chomper1attackt >= 11 && chomper1attackt <= 20) {
    chomper1.x = chomper1.x - chomper1dir * 3;
    chomper1.alpha = chomper1.alpha - 0.1;
  }
  if (chomper1attackt == 20) {
    chomper1.alpha = 0;
    chomper1.x = 1000;
  }
  if (chomper1attackt == 20 && bloodtower == 1) {
    chomper1attackt = randomNumber(25, 60);
  }
  if (chomper1attackt == 84) {
    if (randomNumber(1, 2) == 1) {
      chomper1dir = 1;
    }
    chomper1.x = player1.x + chomper1dir * 50;
    chomper1.y = 350;
  }
  if (chomper1attackt >= 81 + bloodtower * 7 && chomper1attackt <= (90 + bloodtower * 7)) {
    chomper1.alpha = chomper1.alpha + 0.1;
    chomper1.x = chomper1.x + chomper1dir * 3;
  }
  if (chomper1attackt >= 100 && chomper1attackt <= 109) {
    if (chomper1attackt == 106 && chomper1.isTouching(player1)) {
      player1hp = player1hp - 40 * npcdmgmulti;
    }
    chomper1attackt = chomper1attackt + 1;
  } else {
    chomper1.setFrame(1);
    if (chomper1combot == 0) {
      chomper1.mirrorX(chomper1dir);
      chomper1attackt = chomper1attackt + 1;
    } else {
      chomper1attackt = 10;
      chomper1.alpha = 1;
    }
  }
  if (chomper1attackt >= 110) {
    chomper1attackt = 0;
  }
  if (chomper1hp > 0 && chomper1.alpha != 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(chomper1.x - 13, chomper1.y - 43, 23, 2);
    fill("white");
    text("- Chomper -", chomper1.x - 1, chomper1.y - 45.5);
    rect(chomper1.x - 13, chomper1.y - 43, 23 * (chomper1hp / chomper1maxhp), 2);
  }
}
function npc_snowman() {
  snowbody.setAnimation("snowbody");
  snowhead.setAnimation("snowhead");
  snowhat.setAnimation("snowhat");
  snowbody.setCollider("rectangle", -3, 25, 70, 100);
  snowhead.setCollider("circle", 0, 0, 41);
  snowhat.setCollider("rectangle", 200, 0, 400, 50);
  snowbody.scale = 1.5;
  if (bloodtower == 0 || snowmanattackt == 0) {
    snowhead.scale = 0.75;
  }
  snowhat.scale = 1;
  snowbody.collide(iwalls);
  snowhead.collide(iwalls);
  if (snowmancombot >= 1) {
    snowmancombot = snowmancombot - 1;
  }
  if (snowmanattackt >= 40 && snowmanattackt <= 500) {
    snowmanattackt = snowmanattackt + 1;
    if (snowmanattackt >= 40 && snowmanattackt <= 200) {
      snowhead.mirrorX(snowmandir);
      snowhead.velocityX = snowhead.velocityX + 1.05 * snowmandir;
      snowhead.velocityY = snowhead.velocityY + 0.7;
      snowhead.rotation = snowhead.rotation + snowhead.velocityX * 2;
      if (bloodtower == 1) {
        snowhead.scale = snowhead.scale + ((snowmanattackt - 30) % 45) * 0.0004;
      }
      if (snowhat.y > 170) {
        snowhat.velocityY = 0;
        snowhat.y = 170;
      }
      if (snowhat.y < 170) {
        snowhat.velocityY = snowhat.velocityY + 0.35;
      }
      if (snowhead.isTouching(player1)) {
        player1.velocityX = player1.velocityX + snowhead.velocityX * 0.45;
        player1hp = player1hp - Math.round(Math.abs(snowhead.velocityX * 0.5)) * npcdmgmulti;
      }
      if ((snowmanattackt - 30) % (60 - bloodtower * 15) == 0) {
        snowmandir = snowmandir * -1;
        snowhead.scale = 0.75;
      }
    }
    if (snowmanattackt >= 201 && snowmanattackt <= 231) {
      snowhead.pointTo(200, 218);
      snowhead.setSpeedAndDirection(7, snowhead.rotation);
      snowhat.y = snowhat.y - 4;
      snowhead.rotation = 0;
      snowhead.scale = 0.75;
    }
    if (snowmanattackt == 231) {
      snowhead.setVelocity(0, 0);
      snowhead.rotation = 0;
      snowhead.y = 218;
    }
    if (snowmanattackt >= 240 && snowmanattackt <= 460) {
      if (snowmanattackt % (80 - 35 * bloodtower) >= 15 && (snowmanattackt % (80 - 35 * bloodtower)) <= 35) {
        snowhat.play();
        snowhat.setFrame(1);
        snowhat.setSpeedAndDirection(5, snowhat.rotation);
        if (snowhat.isTouching(player1)) {
          player1.velocityY = player1.velocityY + snowhat.velocityY * 2;
          player1.velocityX = player1.velocityX + snowhat.velocityX * 2;
          player1hp = player1hp - 2.5 * npcdmgmulti;
        }
        snowhat.setVelocity(0, 0);
      }
      if (snowmanattackt % (80 - 35 * bloodtower) >= 35) {
        snowhat.pause();
        snowhat.setFrame(0);
        snowhat.pointTo(player1.x, 350);
      }
    }
    if (snowmanattackt == 461) {
      snowhat.pause();
      snowhat.setFrame(0);
    }
    if (snowmanattackt >= 470 && snowmanattackt <= 500) {
      if (snowhat.y > 115) {
        snowhat.rotation = 90;
        snowhat.velocityY = 0;
        snowhat.y = 115;
      }
      if (snowhat.y < 115) {
        snowhat.rotation = snowhat.rotation + 72;
        snowhat.velocityY = snowhat.velocityY + 0.35;
      }
    }
  } else {
    if (player1.x > snowhead.x) {
      snowmandir = 1;
    } else {
      snowmandir = -1;
    }
    snowhead.mirrorX(snowmandir);
    if (snowmanhp != snowmanmaxhp && snowmancombot == 0) {
      snowmanattackt = snowmanattackt + 1;
    }
    snowhat.pause();
    snowhat.setFrame(0);
    snowhat.rotation = 90;
  }
  if (snowmanattackt >= 560) {
    snowmanattackt = 0;
  }
  if (snowmanhp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(snowbody.x - 15, snowbody.y - 85, 23, 2);
    fill("white");
    text("- The Snowman -", snowbody.x - 4, snowbody.y - 88.5);
    rect(snowbody.x - 15, snowbody.y - 85, 23 * (snowmanhp / snowmanmaxhp), 2);
    if (snowmanhp != snowmanmaxhp) {
      strokeWeight(2);
      textSize(14);
      fill("silver");
      rect(50, 60, 300, 8);
      fill("white");
      text("- The Snowman -", 200, 50);
      fill("red");
      rect(50, 60, 300 * (snowmanhp / snowmanmaxhp), 8);
    }
  }
}
function npc_sword1() {
  sword1.setAnimation("hauntedsword");
  sword1.setCollider("rectangle", 35, 0, 115, 20);
  sword1.scale = 0.8;
  if (sword1combot >= 1) {
    sword1combot = sword1combot - 1;
  }
  if (sword1.x < -200 && sword1.velocityX < 0) {
    sword1.velocityX = 0;
  }
  if (sword1.y < -200 && sword1.velocityY < 0) {
    sword1.velocityY = 0;
  }
  if (sword1.x > 600 && sword1.velocityX > 0) {
    sword1.velocityX = 0;
  }
  if (sword1.y > 600 && sword1.velocityY > 0) {
    sword1.velocityY = 0;
  }
  if (sword1attackt == 5 && bloodtower == 1) {
    sword1attackt = 50;
  }
  if (sword1attackt >= 40 + 15 * bloodtower && sword1attackt <= 110) {
    if (sword1attackt >= 40 + 15 * bloodtower && sword1attackt <= 80) {
      sword1.rotation = sword1.rotation + sword1attackt * 1.2;
      if (sword1.isTouching(player1)) {
        player1hp = player1hp - 3 * npcdmgmulti;
        player1.velocityX = player1.velocityX + 2;
        player1.velocityY = player1.velocityY + -3;
      }
    }
    if (sword1attackt == 80) {
      sword1.pointTo(player1.x, player1.y);
    }
    if (sword1attackt >= 90 && sword1attackt <= 110) {
      sword1.setSpeedAndDirection(20 - (sword1attackt - 90) * 1, sword1.rotation);
      if (sword1.isTouching(player1)) {
        player1.velocityX = player1.velocityX + 0.8 * sword1.velocityX;
        player1.velocityY = player1.velocityY + 0.8 * sword1.velocityY;
        player1hp = player1hp - Math.round((0.2 * (20 - (sword1attackt - 90) * 0.1)) * npcdmgmulti);
      }
    }
    if (sword1attackt == 110) {
      sword1.setVelocity(0, 0);
    }
    sword1attackt = sword1attackt + 1;
  } else {
    if (sword1combot == 0) {
      sword1attackt = sword1attackt + 1;
    } else {
      sword1attackt = 1;
    }
    if (sword1.velocityY > 0.5) {
      sword1.velocityY = sword1.velocityY - 0.5;
    } else if ((sword1.velocityY < -0.5)) {
      sword1.velocityY = sword1.velocityY + 0.5;
    } else {
      sword1.velocityY = 0;
    }
  }
  if (sword1attackt >= 150) {
    sword1attackt = 0;
  }
  if (sword1hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(sword1.x - 3, sword1.y - 23, 23, 2);
    fill("white");
    text("- Haunted Sword -", sword1.x + 10, sword1.y - 25.5);
    rect(sword1.x - 3, sword1.y - 23, 23 * (sword1hp / sword1maxhp), 2);
  }
}
function npc_emperor() {
  emperor.scale = 1.06;
  emperor.collide(iwalls);
  if (!(emperor.velocityY > 0 && emperorcombot >= 1)) {
    if (emperor.velocityY <= 3) {
      emperor.velocityY = emperor.velocityY + 0.2;
    }
    if (emperorcombot >= 1) {
      emperorcombot = emperorcombot - 1;
    }
  } else {
    emperor.velocityY = 0;
  }
  if (emperorattackt >= 5 && emperorattackt <= 70) {
    emperorattackt = emperorattackt + 1;
    if (emperorattackt >= 30 && emperorattackt <= 40) {
      emperor.setAnimation("emperorflame");
      emperor.setCollider("rectangle", emperordir * 20, 0, 80, 175);
      emperor.mirrorX(emperordir * -1);
      if (emperor.isTouching(player1)) {
        player1.velocityX = player1.velocityX + 1 * emperordir;
      }
      if ((emperorattackt >= 36 && emperorattackt <= 40) && emperor.isTouching(player1)) {
        player1hp = player1hp - 9 * npcdmgmulti;
        if (emperorattackt == 40) {
          player1.velocityX = player1.velocityX + 4 * emperordir;
        }
      }
    } else {
      if (emperorcombot >= 1 && emperorattackt <= 25) {
        emperorattackt = 0;
      }
      emperor.mirrorX(emperordir);
      emperor.setCollider("rectangle");
      emperor.setAnimation("emperor");
    }
  } else {
    if (emperorhp != emperormaxhp) {
      if (emperorattackt < 0) {
        emperorattackt = emperorattackt + 1;
        if (emperorattackt == -1 || emperorattackt == -10) {
          camera.x = 200;
          camera.y = 200;
        }
        if (emperorattackt == -1) {
          emperor.setAnimation("emperor");
          sword1.x = 200;
          sword1.velocityX = 0;
          sword1.velocityY = 0;
          sword1.y = 50;
          sword1hp = 50;
          sword1maxhp = 50;
          sword1combot = 0;
          sword1attackt = 0;
          sword1loottable = -1;
        }
        if (emperorattackt == -10) {
          emperor.setAnimation("emperor");
          //1
          skeleton1.x = 50;
          skeleton1.velocityX = 0;
          skeleton1.velocityY = 0;
          skeleton1.y = 350;
          skeleton1hp = 25;
          skeleton1maxhp = 25;
          skeleton1combot = 0;
          skeleton1attackt = 0;
          skeleton1loottable = -1;
          //2
          skeleton2.x = 350;
          skeleton2.velocityX = 0;
          skeleton2.velocityY = 0;
          skeleton2.y = 350;
          skeleton2hp = 25;
          skeleton2maxhp = 25;
          skeleton2combot = 0;
          skeleton2attackt = 0;
          skeleton2loottable = -1;
          emperorattackt = 0;
        }
      } else {
        emperor.setAnimation("emperor");
        if (emperorcombot == 0) {
          if (player1.x > emperor.x) {
            emperordir = 1;
          } else {
            emperordir = -1;
          }
          emperor.mirrorX(emperordir * -1);
          emperor.x = emperor.x + emperordir * 0.75;
          if (emperorhp <= (emperormaxhp * (0.3 + bloodtower * 0.2))) {
            emperor.x = emperor.x + emperordir * 0.75;
          }
          if (Math.abs(emperor.x - player1.x) < 60) {
            emperorattackt = emperorattackt + 1;
          }
        }
      }
      if (emperorattackt >= 0) {
        if (sword1hp == 0 && randomNumber(1, 60 - bloodtower * 15) == 1) {
          emperorattackt = -7;
          emperor.setAnimation("emperoroar");
          emperor.setFrame(0);
          camera.x = randomNumber(199, 201);
          camera.y = randomNumber(199, 201);
        }
      }
      if (emperorhp <= (emperormaxhp * (0.3 + bloodtower * 0.2)) && emperorattackt >= 0) {
        if ((skeleton1hp == 0 && skeleton2hp == 0) && randomNumber(1, 90 - bloodtower * 30) == 1) {
          emperorattackt = -17;
          emperor.setAnimation("emperoroar");
          emperor.setFrame(0);
          camera.x = randomNumber(199, 201);
          camera.y = randomNumber(199, 201);
        }
      }
    } else {
      emperor.setAnimation("emperor");
    }
  }
  if (emperorattackt >= 70) {
    emperorattackt = 0;
  }
  if (emperorhp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(emperor.x - 10, emperor.y - 92, 23, 2);
    fill("white");
    text("- The Emperor -", emperor.x + 1.5, emperor.y - 94.5);
    if (emperorhp <= (emperormaxhp * (0.3 + bloodtower * 0.2))) {
      rect(emperor.x - 10, emperor.y - 92, 23 * (emperorhp / (emperormaxhp * (0.3 + bloodtower * 0.2))), 2);
    } else {
      rect(emperor.x - 10, emperor.y - 92, 23 * ((emperorhp - emperormaxhp * (0.3 + bloodtower * 0.2)) / (emperormaxhp * (0.7 - bloodtower * 0.2))), 2);
    }
    if (emperorhp != emperormaxhp) {
      strokeWeight(2);
      textSize(14);
      fill("silver");
      rect(50, 60, 300, 8);
      fill("white");
      text("- The Emperor -", 200, 50);
      if (emperorhp <= (emperormaxhp * (0.3 + bloodtower * 0.2))) {
        rect(50, 60, 300 * (emperorhp / (emperormaxhp * (0.3 + bloodtower * 0.2))), 8);
      } else {
        rect(50, 60, 300, 8);
        fill("black");
        rect(50, 60, 300 * ((emperorhp - emperormaxhp * (0.3 + bloodtower * 0.2)) / (emperormaxhp * (0.7 - bloodtower * 0.2))), 8);
      }
    }
  }
}
function npc_princess1() {
  princess1.setAnimation("p_pretty");
  princess1atk.setAnimation("heart");
  princess1.scale = 0.6;
  princess1.collide(iwalls);
  if (!(princess1.velocityY > 0 && princess1combot >= 1)) {
    princess1.velocityY = princess1.velocityY + 0.65;
  } else {
    princess1combot = princess1combot - 1;
    princess1.velocityY = 0;
  }
  if (princess1attackt >= 22 && princess1attackt <= 45) {
    
  } else {
    princess1.setFrame(0);
  }
  if (princess1attackt == 41) {
    princess1atk.x = princess1.x;
    princess1atk.y = princess1.y;
    princess1atk.scale = 0.1;
    princess1atk.alpha = 1;
    princess1atk.mirrorY(princess1dir);
    princess1atk.pointTo(player1.x, player1.y);
    if (bloodtower == 1) {
      princess1atk.setSpeedAndDirection(12, princess1atk.rotation);
    } else {
      princess1atk.setSpeedAndDirection(10, princess1atk.rotation);
    }
  }
  if (princess1attackt >= 41 && princess1attackt <= 60) {
    princess1attackt = princess1attackt + 1;
    princess1atk.scale = princess1atk.scale + (0.05 + bloodtower * 0.01);
    princess1atk.alpha = princess1atk.alpha - 0.05;
    if (princess1atk.isTouching(player1)) {
      princess1atk.x = 1000;
      player1hp = player1hp - (5 + 30 * princess1atk.alpha) * npcdmgmulti;
      player1stunt = Math.round((30 * (1 + bloodtower * 0.25)) * princess1atk.alpha);
    }
  } else {
    if (player1.x > princess1.x) {
      princess1dir = 1;
    } else {
      princess1dir = -1;
    }
    princess1.mirrorX(princess1dir);
    if (princess1combot == 0) {
      princess1attackt = princess1attackt + 1;
      princess1.play();
    } else {
      princess1.pause();
      princess1.setFrame(0);
    }
  }
  if (princess1attackt >= 70) {
    princess1atk.x = 1000;
    princess1attackt = 0;
  }
  if (princess1hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(princess1.x - 13, princess1.y - 43, 23, 2);
    fill("white");
    text("- Princess Pretty -", princess1.x - 1, princess1.y - 45.5);
    rect(princess1.x - 13, princess1.y - 43, 23 * (princess1hp / princess1maxhp), 2);
  }
}
function npc_storyteller() {
  storyteller.setAnimation("storyteller");
  storyteller.scale = 0.5;
  storytelleratk1.scale = 0.4;
  storyteller.collide(iwalls);
  if (!(storyteller.velocityY > 0 && storytellercombot >= 1)) {
    storyteller.velocityY = storyteller.velocityY + 0.65;
  } else {
    storytellercombot = storytellercombot - 1;
    storyteller.velocityY = 0;
  }
  if (storytellerattackt >= 30 && storytellerattackt <= 65) {
    storytellerattackt = storytellerattackt + 1;
    if (storytellerattackt >= 30 && storytellerattackt <= (43 - bloodtower * 6)) {
      storytelleratk1.setAnimation("book");
      textSize(15);
      text("Magical spell!", storyteller.x, storyteller.y - 80);
      storytelleratk1.x = storyteller.x + storytellerdir * 20;
      storytelleratk1.y = storyteller.y;
    } else {
      storytelleratk1.setAnimation("magicbullet");
      storytelleratk1.x = storytelleratk1.x + (storytellerattackt - (43 - bloodtower * 6)) * (storytellerdir * 1.3);
      if (storytelleratk1.isTouching(player1)) {
        player1hp = player1hp - 3;
        player1.velocityX = player1.velocityX + storytellerdir * 2.5;
      }
    }
    storytelleratk1.mirrorX(storytellerdir);
  } else {
    if (player1.x > storyteller.x) {
      storytellerdir = 1;
    } else {
      storytellerdir = -1;
    }
    storyteller.mirrorX(storytellerdir);
    if (storytellerattackt >= -20 && storytellerattackt <= -1) {
      storytellerattackt = storytellerattackt + 1;
      storytelleratk1.setAnimation("book");
      storytelleratk1.x = storyteller.x + storytellerdir * 20;
      storytelleratk1.y = storyteller.y;
      if (storytellerattackt >= -13 && storytellerattackt <= -1) {
        textSize(15);
        text("Dragon!", storyteller.x, storyteller.y - 80);
      }
      if (storytellerattackt == -1) {
        dragon1.x = 200 + 100 * storytellerdir;
        dragon1.velocityX = 0;
        dragon1.velocityY = 0;
        dragon1.y = 300;
        dragon1hp = 200 + fl * 10;
        dragon1maxhp = 200 + fl * 10;
        dragon1combot = 0;
        dragon1attackt = 0;
        dragon1loottable = -1;
      }
    } else {
      if (storytellerhp != storytellermaxhp) {
        storytelleratk1.x = 1000;
        if (randomNumber(1, 150) == 1 && dragon1hp == 0) {
          storytellerattackt = -20;
        }
        if (storytellercombot == 0) {
          storyteller.x = storyteller.x + storytellerdir * 1;
          storytellerattackt = storytellerattackt + 1;
          storyteller.play();
        } else {
          storyteller.pause();
        }
      } else {
        storyteller.pause();
      }
    }
  }
  if (storytellerattackt >= 65 || bloodtower == 1 && storytellerattackt >= 58) {
    storytelleratk1.x = 1000;
    storytellerattackt = 0;
  }
  if (storytellerhp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(storyteller.x - 10, storyteller.y - 43, 23, 2);
    fill("white");
    text("- The story teller -", storyteller.x + 1.5, storyteller.y - 45.5);
    rect(storyteller.x - 10, storyteller.y - 43, 23 * (storytellerhp / storytellermaxhp), 2);
    if (storytellerhp != storytellermaxhp) {
      strokeWeight(2);
      textSize(14);
      fill("silver");
      rect(50, 60, 300, 8);
      fill("white");
      text("- The story teller -", 200, 50);
      fill("red");
      rect(50, 60, 300 * (storytellerhp / storytellermaxhp), 8);
    }
  }
}
function npc_dragon1() {
  dragon1.setAnimation("dragon");
  dragon1atk.setAnimation("fireball");
  dragon1.setCollider("rectangle", 50 * dragon1dir, 0, 190, 300);
  dragon1.scale = 0.35;
  dragon1atk.scale = 1.1;
  dragon1.collide(iwalls);
  if (dragon1atk.isTouching(iwall4)) {
    dragon1atk.setVelocity(0, 0);
  }
  if (dragon1combot >= 1) {
    dragon1combot = dragon1combot - 1;
  } else {
    if (dragon1.velocityY < 2 + bloodtower) {
      dragon1.velocityY = dragon1.velocityY + 0.2;
    }
  }
  if (player1.x > dragon1.x) {
    dragon1dir = 1;
  } else {
    dragon1dir = -1;
  }
  dragon1.mirrorX(dragon1dir);
  if (dragon1attackt == 90 && bloodtower == 1) {
    dragon1attackt = 120;
  }
  if (dragon1attackt == 120) {
    dragon1attackt = 120 + Math.round((1 - dragon1.y / 350) * 8);
    if (dragon1attackt >= 136) {
      dragon1attackt = 136;
    }
  }
  if (dragon1attackt >= 120 && dragon1attackt <= 300) {
    dragon1.x = dragon1.x + 1.5 * dragon1dir;
    if ((dragon1attackt >= 120 && dragon1attackt <= 136) && dragon1.y > 75) {
      dragon1.y = dragon1.y - (20 - (dragon1attackt - 120));
    }
    if ((dragon1attackt - 150) % 38 == 0) {
      dragon1atk.x = dragon1.x + dragon1dir * 35;
      dragon1atk.y = dragon1.y - 20;
      dragon1atk.pointTo(player1.x, player1.y);
      dragon1atk.setSpeedAndDirection(10, dragon1atk.rotation);
    }
    if (dragon1atk.isTouching(player1)) {
      player1hp = player1hp - 2 * npcdmgmulti;
    }
    dragon1.velocityY = 0;
    dragon1attackt = dragon1attackt + 1;
  } else {
    dragon1.x = dragon1.x + -0.75 * dragon1dir;
    if (dragon1combot == 0) {
      dragon1attackt = dragon1attackt + 1;
    }
  }
  if (dragon1attackt >= 300) {
    dragon1atk.x = 1000;
    dragon1attackt = 0;
  }
  if (dragon1hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(dragon1.x - 10, dragon1.y - 43, 23, 2);
    fill("white");
    text("- Dragon -", dragon1.x + 1.5, dragon1.y - 45.5);
    rect(dragon1.x - 10, dragon1.y - 43, 23 * (dragon1hp / dragon1maxhp), 2);
  }
}
function npc_inferno() {
  inferno.setAnimation("inferno");
  inferno.scale = 0.5;
  infernoatk.tint = "yellow";
  inferno.collide(iwalls);
  if (!(inferno.velocityY > 0 && infernocombot >= 1)) {
    inferno.velocityY = inferno.velocityY + 0.65;
  } else {
    infernocombot = infernocombot - 1;
    inferno.velocityY = 0;
  }
  if ((infernoattackt >= 20 && infernoattackt <= 65) && infernoattack == 0) {
    infernoattackt = infernoattackt + 1;
    if (infernoattackt >= 23 + bloodtower * 14 && infernoattackt <= (43 + bloodtower * 4)) {
      stroke("black");
      strokeWeight(2);
      fill("black");
      ellipse(inferno.x, inferno.y - 22, 20, 20);
      fill(rgb(255, 225, 0, 0.5));
      ellipse(inferno.x, inferno.y - 22, (infernoattackt - (23 + bloodtower * 14)) * 1.2, 20);
      fill(rgb(255, 225, 0, 1));
      ellipse(inferno.x, inferno.y - 22, (infernoattackt - (23 + bloodtower * 14)) * 0.6, 20);
      stroke("gray");
      if (inferno.isTouching(player1)) {
        
      } else {
        inferno.x = inferno.x + (Math.abs((player1.x - 15 * infernodir) - inferno.x) * 0.2) * infernodir;
      }
    }
    if (infernoattackt == 50) {
      infernoatk.setFrame(0);
    }
    if (infernoattackt >= 50 && infernoattackt <= 65) {
      infernoatk.scale = 0.75 + bloodtower * 0.1;
      infernoatk.x = inferno.x + infernodir * (20 + bloodtower * 5);
      infernoatk.y = inferno.y;
      if (infernoattackt <= 57) {
        infernoatk.setCollider("rectangle", infernodir * 10, -10, 50, 110);
      } else {
        infernoatk.setCollider("rectangle", infernodir * 10, -60, 120, 30);
      }
      infernoatk.setAnimation("slash");
      if (infernoatk.isTouching(player1)) {
        player1hp = player1hp - 4 * npcdmgmulti;
        player1.velocityX = player1.velocityX + infernodir * 1.25;
        player1.velocityY = player1.velocityY - 1.25;
        player1.y = player1.y - 3;
      }
    }
    infernoatk.mirrorX(infernodir);
  } else if (((infernoattackt >= 10 && infernoattackt <= 64) && infernoattack == 1)) {
    infernoatk.setAnimation("shadowblade");
    infernoatk.setCollider("rectangle");
    infernoattackt = infernoattackt + 1;
    if ((infernoattackt - 10) % (20 - bloodtower * 5) == 0) {
      infernoatk.x = inferno.x;
      infernoatk.y = inferno.y;
      infernoatk.pointTo(player1.x, player1.y);
      infernoatk.setSpeedAndDirection(25 + bloodtower * 8, infernoatk.rotation);
      infernoatk.rotation = infernoatk.rotation + 270;
      infernoatk.scale = 0.1;
    } else if (((infernoattackt - 10) % (20 - bloodtower * 5) == 1)) {
      
    } else {
      if (infernoatk.isTouching(player1)) {
        player1hp = player1hp - 4 * npcdmgmulti;
        player1.velocityX = player1.velocityX + infernoatk.velocityX * (0.13 + bloodtower * 0.08);
        player1.velocityY = player1.velocityY + infernoatk.velocityY * (0.13 + bloodtower * 0.08);
      }
    }
    infernoatk.scale = infernoatk.scale + (0.1 + bloodtower * 0.05);
    if (infernoattackt >= 64) {
      infernoatk.x = 1000;
      infernoatk.rotation = 0;
      infernoatk.setVelocity(0, 0);
    }
  } else if (((infernoattackt >= 10 && infernoattackt <= 65) && infernoattack == 2)) {
    infernoatk.setCollider("rectangle");
    infernoattackt = infernoattackt + 1;
    if (infernoattackt == 20) {
      inferno.x = player1.x;
      if (player1.y >= 0 && (player1.y) <= 400) {
        inferno.y = player1.y;
      }
      if (bloodtower == 1) {
        infernoattackt = 25;
      }
    }
    if (infernoattackt >= 20 + bloodtower * 5 && infernoattackt <= 40) {
      stroke("yellow");
      strokeWeight(2);
      fill("black");
      ellipse(inferno.x, inferno.y, 500 + ((20 + bloodtower * 5) - infernoattackt) * (25 + bloodtower * 8.3), 500 + ((20 + bloodtower * 5) - infernoattackt) * (25 + bloodtower * 8.3));
      stroke("gray");
      inferno.velocityY = 0;
    }
    if (infernoattackt == 41) {
      infernoatk.setFrame(0);
      infernoatk.x = inferno.x;
      infernoatk.y = inferno.y + (20 - bloodtower * 10);
      infernoatk.setAnimation("shadowslice");
    }
    if (infernoattackt >= 42 && infernoattackt <= 50) {
      infernoatk.scale = 0.6 + bloodtower * 0.1;
      if (infernoatk.isTouching(player1)) {
        player1hp = player1hp - 5 * npcdmgmulti;
      }
    }
    if (infernoattackt == 51) {
      infernoatk.x = 1000;
    }
  } else {
    if (player1.x > inferno.x) {
      infernodir = 1;
    } else {
      infernodir = -1;
    }
    inferno.mirrorX(infernodir);
    if (infernohp != infernomaxhp && infernocombot == 0) {
      inferno.x = inferno.x + infernodir * 1.75;
      if (infernoattackt == 0) {
        infernoattack = randomNumber(0, 2);
      }
      infernoattackt = infernoattackt + 1;
      inferno.play();
    } else {
      inferno.pause();
    }
  }
  if (infernoattackt >= 65) {
    infernoatk.x = 1000;
    infernoattackt = 0;
  }
  if (infernohp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(inferno.x - 10, inferno.y - 43, 23, 2);
    fill("white");
    text("- The Inferno -", inferno.x + 1.5, inferno.y - 45.5);
    rect(inferno.x - 10, inferno.y - 43, 23 * (infernohp / infernomaxhp), 2);
    if (infernohp != infernomaxhp) {
      strokeWeight(2);
      textSize(14);
      fill("silver");
      rect(50, 60, 300, 8);
      fill("white");
      text("- The Inferno -", 200, 50);
      fill("red");
      rect(50, 60, 300 * (infernohp / infernomaxhp), 8);
    }
  }
}
function npc_socp1() {
  socp1.setAnimation("socp");
  socp1atk.setAnimation("flask");
  socp1.scale = 0.5;
  socp1atk.scale = 0.25;
  socp1atk.rotationSpeed = 15;
  if (!(socp1.velocityY > 0 && socp1combot >= 1)) {
    socp1.velocityY = socp1.velocityY + 0.65;
  } else {
    socp1combot = socp1combot - 1;
    socp1.velocityY = 0;
  }
  socp1.collide(iwalls);
  if (socp1attackt >= 11 && socp1attackt <= 41) {
    if (Math.abs(player1.x - socp1.x) > 110) {
      socp1.x = socp1.x + socp1dir * 3;
    }
  }
  if (socp1attackt == 41) {
    socp1atk.x = socp1.x;
    socp1atk.y = socp1.y;
  }
  if (socp1attackt >= 41 && socp1attackt <= 70) {
    socp1attackt = socp1attackt + 1;
    socp1atk.x = socp1atk.x + (8 + 3 * bloodtower) * socp1dir;
    socp1atk.y = socp1atk.y + (socp1attackt - 55) * 0.25;
    socp1atk.mirrorX(skeleton1dir);
    if (socp1atk.isTouching(player1)) {
      socp1attackt = -15;
      player1.velocityX = player1.velocityX + 5 * socp1dir;
      player1hp = player1hp - 16 * npcdmgmulti;
      socp1atk.y = Math.round(coins * 0.03);
      coins = coins - Math.round(coins * 0.03);
      socp1atk.x = 1000;
    }
  } else {
    if (player1.x > socp1.x) {
      socp1dir = 1;
    } else {
      socp1dir = -1;
    }
    socp1.mirrorX(socp1dir);
    if (socp1attackt < 0) {
      textSize(9);
      fill("white");
      text(("-" + socp1atk.y) + " coins", player1.x, player1.y - 35);
      socp1attackt = socp1attackt + 1;
    } else {
      if (socp1combot == 0) {
        socp1.x = socp1.x - socp1dir * (1.5 + 0.5 * bloodtower);
        socp1attackt = socp1attackt + 1;
        socp1.play();
      } else {
        socp1.pause();
      }
    }
  }
  if (socp1attackt >= 71) {
    socp1atk.x = 1000;
    socp1attackt = 0;
  }
  if (socp1hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(socp1.x - 13, socp1.y - 43, 23, 2);
    fill("white");
    text("- SOCP -", socp1.x - 1, socp1.y - 45.5);
    rect(socp1.x - 13, socp1.y - 43, 23 * (socp1hp / socp1maxhp), 2);
  }
}
function npc_cloud() {
  cloud.setAnimation("cloud");
  cloudatk.setAnimation("lightning");
  cloudatk.scale = 1.1 + bloodtower * 0.15;
  cloud.velocityY = 0;
  if (cloudattackt == 10) {
    cloudatk.x = player1.x;
    cloudatk.collide(iwalls);
    cloudatk.y = 230 + 30 * bloodtower;
  }
  if (cloudattackt >= 10 && cloudattackt <= 50) {
    if (cloudattackt >= 10 && cloudattackt <= 35) {
      cloudatk.setFrame(0);
    }
    cloudattackt = cloudattackt + 1;
    if (cloudattackt >= 44 && cloudattackt <= 47) {
      if (cloudatk.isTouching(player1)) {
        player1hp = player1hp - 9 * npcdmgmulti;
      }
      if (cloudatk.isTouching(cloud1) && cloud1combot == 0) {
        cloud1attackt = 50;
      }
      if (cloudatk.isTouching(cloud2) && cloud2combot == 0) {
        cloud2attackt = 50;
      }
    }
    if (cloudattackt == 50) {
      cloudatk.x = 1000;
    }
  } else {
    if (cloudhp != cloudmaxhp) {
      if (cloud.scale < 1) {
        cloud.x = 200;
        cloud.y = 100;
        cloud.scale = cloud.scale + 0.03;
      } else {
        cloudattackt = cloudattackt + 1;
      }
      if (cloudattackt == -1) {
        cloud1.x = 350;
        cloud1.velocityX = 0;
        cloud1.velocityY = 0;
        cloud1.y = 50;
        cloud1hp = 100 + 10 * fl;
        cloud1maxhp = 100 + 10 * fl;
        cloud1combot = 0;
        cloud1attackt = 0;
        cloudattackt = 0;
      }
      if (cloudattackt == -10) {
        cloud2.x = 50;
        cloud2.velocityX = 0;
        cloud2.velocityY = 0;
        cloud2.y = 50;
        cloud2hp = 100 + 10 * fl;
        cloud2maxhp = 100 + 10 * fl;
        cloud2combot = 0;
        cloud2attackt = 0;
        cloudattackt = 0;
      }
      if (cloud1hp == 0 && randomNumber(1, 60 - bloodtower * 15) == 1) {
        cloudattackt = -7;
      } else if ((cloud2hp == 0 && randomNumber(1, 60 - bloodtower * 15) == 1)) {
        cloudattackt = -17;
      }
    }
  }
  if (cloudattackt >= 90 - bloodtower * 15) {
    cloudattackt = 0;
  }
  if (cloudhp != cloudmaxhp) {
    strokeWeight(2);
    textSize(14);
    fill("silver");
    rect(50, 60, 300, 8);
    fill("white");
    text("- The Cloud -", 200, 50);
    rect(50, 60, 300 * (cloudhp / cloudmaxhp), 8);
  }
}
function npc_cloud1() {
  cloud1.setAnimation("cloudwalk");
  cloud1.scale = 0.3;
  cloud1atk.scale = 0.7;
  if (!(cloud1.velocityY > 0 && cloud1combot >= 1)) {
    cloud1.velocityY = cloud1.velocityY + 0.65;
  } else {
    cloud1combot = cloud1combot - 1;
    cloud1.velocityY = 0;
  }
  cloud1.collide(iwalls);
  if (cloud1attackt >= 50 && cloud1attackt <= 70) {
    cloud1attackt = cloud1attackt + 1;
    if (cloud1attackt >= 50 && cloud1attackt <= 60) {
      cloud1atk.setAnimation("lightning");
      cloud1atk.setFrame(0);
    }
    cloud1atk.x = cloud1.x + cloud1dir * 80;
    cloud1atk.y = cloud1.y + 20;
    cloud1atk.mirrorX(cloud1dir);
    if (cloud1dir == 1) {
      cloud1atk.rotation = 270;
    } else {
      cloud1atk.rotation = 90;
    }
    if (cloud1attackt >= 65 && cloud1attackt <= 70) {
      if (cloud1atk.isTouching(player1)) {
        player1.velocityX = player1.velocityX + 2 * cloud1dir;
        player1hp = player1hp - 4 * npcdmgmulti;
      }
      if (cloud1atk.isTouching(cloud2)) {
        if (cloud2attackt < 50 && cloud2combot == 0) {
          cloud2attackt = 50;
        }
        cloud2.velocityX = cloud2.velocityX + 0.75 * cloud1dir;
      }
    }
  } else {
    if (player1.x > cloud1.x) {
      cloud1dir = 1;
    } else {
      cloud1dir = -1;
    }
    cloud1.mirrorX(cloud1dir);
    if (cloud1combot == 0 && cloudhp != cloudmaxhp) {
      cloud1.x = cloud1.x + cloud1dir * 0.9;
      if (Math.abs(player1.x - cloud1.x) < 50 + bloodtower * 70) {
        cloud1attackt = cloud1attackt + 1;
      }
      cloud1.play();
    } else {
      cloud1.pause();
    }
  }
  if (cloud1attackt >= 71) {
    cloud1atk.x = 1000;
    cloud1attackt = 0;
  }
  if (cloud1hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(cloud1.x - 13, cloud1.y - 43, 23, 2);
    fill("white");
    text("- Cloud Servant -", cloud1.x - 1, cloud1.y - 45.5);
    rect(cloud1.x - 13, cloud1.y - 43, 23 * (cloud1hp / cloud1maxhp), 2);
  }
}
function npc_cloud2() {
  cloud2.setAnimation("cloudwalk");
  cloud2.scale = 0.3;
  cloud2atk.scale = 0.7;
  if (!(cloud2.velocityY > 0 && cloud2combot >= 1)) {
    cloud2.velocityY = cloud2.velocityY + 0.65;
  } else {
    cloud2combot = cloud2combot - 1;
    cloud2.velocityY = 0;
  }
  cloud2.collide(iwalls);
  if (cloud2attackt >= 50 && cloud2attackt <= 70) {
    cloud2attackt = cloud2attackt + 1;
    if (cloud2attackt >= 50 && cloud2attackt <= 60) {
      cloud2atk.setAnimation("lightning");
      cloud2atk.setFrame(0);
    }
    cloud2atk.x = cloud2.x + cloud2dir * 80;
    cloud2atk.y = cloud2.y + 20;
    cloud2atk.mirrorX(cloud2dir);
    if (cloud2dir == 1) {
      cloud2atk.rotation = 270;
    } else {
      cloud2atk.rotation = 90;
    }
    if (cloud2attackt >= 65 && cloud2attackt <= 70) {
      if (cloud2atk.isTouching(player1)) {
        player1.velocityX = player1.velocityX + 2 * cloud2dir;
        player1hp = player1hp - 4 * npcdmgmulti;
      }
      if (cloud2atk.isTouching(cloud1)) {
        cloud1.velocityX = cloud1.velocityX + 0.75 * cloud2dir;
        if (cloud1attackt < 50 && cloud1combot == 0) {
          cloud1attackt = 50;
        }
      }
    }
  } else {
    if (player1.x > cloud2.x) {
      cloud2dir = 1;
    } else {
      cloud2dir = -1;
    }
    cloud2.mirrorX(cloud2dir);
    if (cloud2combot == 0) {
      cloud2.x = cloud2.x + cloud2dir * 0.9;
      if (Math.abs(player1.x - cloud2.x) < 50 + bloodtower * 70) {
        cloud2attackt = cloud2attackt + 1;
      }
      cloud2.play();
    } else {
      cloud2.pause();
    }
  }
  if (cloud2attackt >= 71) {
    cloud2atk.x = 1000;
    cloud2attackt = 0;
  }
  if (cloud2hp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(cloud2.x - 13, cloud2.y - 43, 23, 2);
    fill("white");
    text("- Cloud Servant -", cloud2.x - 1, cloud2.y - 45.5);
    rect(cloud2.x - 13, cloud2.y - 43, 23 * (cloud2hp / cloud2maxhp), 2);
  }
}
function npc_nerd() {
  if (nerdclass <= 4) {
    nerd.scale = 0.5;
  }
  if (nerdclass == 5) {
    nerd.setCollider("rectangle", 0, 0, 40 + finalboss * 30, 130 + finalboss * 20);
  } else {
    nerd.setAnimation("nerd");
  }
  nerd.collide(iwalls);
  if (!(nerd.velocityY > 0 && nerdcombot >= 1)) {
    nerd.velocityY = nerd.velocityY + 0.65;
  } else {
    nerdcombot = nerdcombot - 1;
    nerd.velocityY = 0;
  }
  if (nerdclass == 0) {
    nerdclass = player1class + 1;
    if (nerdclass == 4 || nerdclass >= 6) {
      nerdclass = randomNumber(1, 3);
    }
    if (nerdclass == 5) {
      nerdclass = 3;
    }
  }
  if (nerdclass == 1) {
    if (nerdattackt >= 1 && nerdattackt <= 36) {
      if (nerdattackt >= 1 && nerdattackt <= 8) {
        nerdatk.x = nerd.x + (nerdattackt - 40) * (4 * nerddir);
        nerdatk.mirrorX(nerddir);
        nerdatk.setAnimation("punch");
        nerdatk.scale = 0.65;
        if (nerdattackt == 1) {
          if (nerddir == -1) {
            nerdatk.rotation = 90;
          } else {
            nerdatk.rotation = 270;
          }
        }
        nerdatk.x = nerd.x + nerddir * 20;
        nerdatk.y = nerd.y + nerdattackt * -3;
        if (nerdatk.isTouching(player1)) {
          player1.y = player1.y - 2;
          player1.velocityX = player1.velocityX + 1.5 * nerddir;
          player1.velocityY = -6;
          nerdatk.rotation = nerdatk.rotation + 0.01;
          player1hp = player1hp - 5 * npcdmgmulti;
        }
      }
      if (nerdattackt >= 9 && nerdattackt <= 36) {
        if (nerdatk.rotation == 90 || nerdatk.rotation == 270) {
          nerdattackt = 36;
        }
        if (nerdattackt == 9) {
          nerd.velocityY = -10;
        }
        nerd.x = nerd.x + nerddir * 6;
        nerdatk.mirrorX(nerddir);
        player1.collide(nerd);
        nerdatk.rotation = 0;
        if (nerdattackt % 4 == 1) {
          nerdatk.y = nerd.y + randomNumber(-15, 15);
        }
        if (nerdattackt % 4 >= 1 && (nerdattackt % 4) <= 4) {
          nerdatk.x = nerd.x + nerddir * ((nerdattackt % 4) * 10);
          if (nerdatk.isTouching(player1)) {
            player1.velocityX = player1.velocityX + 1.5 * nerddir;
            player1hp = player1hp - 3 * npcdmgmulti;
          }
        }
      }
      nerdattackt = nerdattackt + 1;
    } else {
      nerdwalk(2.5, 0, 1);
      nerd.mirrorX(nerddir);
    }
    if (nerdattackt == 37) {
      nerdatk.x = 1000;
    }
    if (nerdattackt >= 90) {
      nerdattackt = 0;
    }
  }
  if (nerdclass == 2) {
    if (nerdattackt >= 1 && nerdattackt <= 17) {
      if (nerdattackt == 1) {
        nerd.pause();
      }
      if (nerdattackt == 10) {
        nerdatk.x = nerd.x + nerddir * 25;
        nerdatk.y = nerd.y + 5;
        nerd.x = nerd.x + nerddir * 100;
        nerdatk.mirrorX(nerddir);
        nerdatk.setAnimation("shadowshift");
        nerdatk.scale = 0.85;
        if (nerdatk.isTouching(player1)) {
          player1.velocityX = player1.velocityX + 20 * nerddir;
          player1hp = player1hp - 20 * npcdmgmulti;
        }
      }
      if (nerdattackt == 13) {
        nerdatk.x = nerd.x + nerddir * 55;
        nerdatk.y = nerd.y + 5;
        nerdatk.mirrorX(nerddir);
        nerdatk.setAnimation("spike");
        nerdatk.setFrame(0);
        nerdatk.scale = 1.1;
        if (nerdatk.isTouching(player1)) {
          player1.velocityX = player1.velocityX + 3 * nerddir;
          player1hp = player1hp - 35 * npcdmgmulti;
        }
      }
      nerdattackt = nerdattackt + 1;
    } else {
      nerdwalk(1.5, 1, 0);
      nerd.play();
      nerd.mirrorX(nerddir);
    }
    if (nerdattackt == 17) {
      nerdatk.x = 1000;
    }
    if (nerdattackt == 40) {
      if (bloodtower == 1) {
        if (nerdatk.rotation < 0.03) {
          nerdattackt = 1;
        }
        nerdatk.rotation = nerdatk.rotation + 0.01;
      }
    }
    if (nerdattackt >= 75 + bloodtower * 45) {
      nerdattackt = 0;
      nerdatk.rotation = 0;
    }
    if (nerd.x > 375) {
      nerd.x = 375;
    }
    if (nerd.x < 25) {
      nerd.x = 25;
    }
  }
  if (nerdclass == 3) {
    if (nerdattackt >= 1 && nerdattackt <= 50) {
      if (nerdattackt == 1) {
        nerdatk.x = nerd.x;
        nerdatk.y = nerd.y;
        nerdatk.rotation = 0.5;
        nerdatk.setAnimation("fireball");
        nerdatk.mirrorX(nerddir);
        nerdatk.scale = 0.85;
      }
      if (nerdatk.rotation == 1) {
        nerdatk.x = 1000;
      }
      if ((nerdattackt >= 1 && nerdattackt <= 40) && nerdatk.rotation == 0.5) {
        nerdatk.x = nerdatk.x + nerddir * (10 + bloodtower * 4);
        if (nerdatk.isTouching(player1)) {
          nerdatk.setAnimation("fireballboom");
          nerdatk.rotation = 1;
          nerdatk.scale = 1.25;
          player1.velocityX = player1.velocityX + 3 * nerddir;
          player1hp = player1hp - 20 * npcdmgmulti;
          if (bloodtower == 1 ) {
            if (sword1hp == 0) {
              sword1.x = player1.x;
              sword1.velocityX = 0;
              sword1.velocityY = 0;
              sword1.y = player1.y;
              sword1hp = 15 + 2 * fl;
              sword1maxhp = 15 + 2 * fl;
              sword1combot = 0;
              sword1attackt = 0;
            }
          } else {
            if (skeleton1hp == 0) {
              skeleton1.x = player1.x;
              skeleton1.velocityX = 0;
              skeleton1.velocityY = 0;
              skeleton1.y = player1.y;
              skeleton1hp = 15 + 2 * fl;
              skeleton1maxhp = 15 + 2 * fl;
              skeleton1combot = 0;
              skeleton1attackt = 0;
              skeleton1loottable = -1;
            }
          }
        }
      }
      nerdattackt = nerdattackt + 1;
    } else {
      nerdwalk(1, 1, 0);
      nerd.play();
      nerd.mirrorX(nerddir);
    }
    if (nerdattackt == 50) {
      nerdatk.x = 1000;
    }
    if (nerdattackt >= 120) {
      nerdattackt = 0;
      nerdatk.rotation = 0;
    }
  }
  if (nerdclass == 5) {
    if (nerdattackt >= 0 && nerdattackt <= 90) {
      nerdattackt = nerdattackt + 1;
      if (nerdattack == 0) {
        nerdatk.rotation = 0;
        if (bloodtower == 1 & nerdattackt == 0) {
          nerdattackt = 15;
        }
        if (nerdattackt >= 0 && nerdattackt <= 30) {
          nerd.setFrame(0);
          nerd.pause();
        }
        if (nerdattackt == 30) {
          nerd.setAnimation("nerd_slam");
          nerdatk.setAnimation("aydenboom");
          nerd.setFrame(0);
          nerd.play();
          nerdatk.scale = 0.5;
          nerdatk.alpha = 0.75;
          nerd.y = nerd.y - 45;
        }
        if (nerdattackt >= 30 && nerdattackt <= 50) {
          nerd.velocityY = 0;
        }
        if (nerdattackt == 50) {
          nerdatk.play();
          nerdatk.setFrame(0);
          nerdatk.x = nerd.x + 200 * nerddir;
          nerdatk.y = nerd.y + 150;
          nerd.y = nerd.y + 45;
          if (player1.isTouching(nerdatk)) {
            if (nerdatk.x + -50 * nerddir > player1.x) {
              player1.velocityX = player1.velocityX - 15;
            } else {
              player1.velocityX = player1.velocityX + 15;
            }
            player1hp = player1hp - 50 * npcdmgmulti;
          }
          nerd.setAnimation("nerd");
        }
        if (nerdattackt == 55) {
          nerdatk.x = 1000;
          nerdatk.alpha = 1;
          nerdattackt = 90;
        }
      }
      if (nerdattack == 1) {
        nerdatk.mirrorX(nerddir);
        nerdatk.rotation = nerdatk.rotation + nerdattackt * (nerddir * -1);
        if (nerdattackt == 20) {
          nerdatk.setAnimation("scythe");
          nerdatk.x = nerd.x;
          nerdatk.y = nerd.y;
          nerdatk.scale = 0.55;
          nerdatk.alpha = 1;
          nerdatk.rotation = 0;
          nerdattackdirx = player1.x - nerdatk.x;
          nerdattackdiry = player1.y - nerdatk.y;
        }
        if (nerdattackt >= 20 && nerdattackt <= 55) {
          nerdatk.x = nerdatk.x + (nerdattackdirx * nerdattackt) * 0.001;
          nerdatk.y = nerdatk.y + (nerdattackdiry * nerdattackt) * 0.001;
        }
        if (nerdattackt == 55) {
          nerdattackdirx = nerdattackdirx * -1;
          nerdattackdiry = nerdattackdiry * -1;
        }
        if (nerdattackt >= 55 && nerdattackt <= 90) {
          nerdatk.x = nerdatk.x + (nerdattackdirx * nerdattackt) * 0.0012;
          nerdatk.y = nerdatk.y + (nerdattackdiry * nerdattackt) * 0.0012;
        }
        if (nerdattackt >= 20 && nerdattackt <= 90) {
          if (player1.isTouching(nerdatk)) {
            player1.velocityX = player1.velocityX + nerdattackdirx * 0.012;
            player1.velocityY = player1.velocityY + nerdattackdiry * 0.012;
            player1hp = player1hp - 2 * npcdmgmulti;
          }
        }
        if (nerdattackt == 91) {
          nerdatk.x = 1000;
          nerdatk.alpha = 1;
        }
      }
    } else {
      if (finalboss == 1) {
        nerdwalk(2 * (1 - nerdhp / nerdmaxhp), 1, 0);
        nerd.setAnimation("nerd");
        nerd.play();
        nerd.mirrorX(nerddir);
      }
    }
    if (bloodtower == 1 & nerdattackt == 120) {
      nerdattackt = 150;
    }
    if (nerdattackt >= 150) {
      if (Math.abs(player1.x - nerd.x) < 180) {
        nerdattack = 0;
      } else {
        nerdattack = 1;
      }
      nerdattackt = 0;
    }
    if (bloodtower == 1 & nerdattackt2 == 50) {
      nerdattackt2 = 80;
    }
    if (nerdattackt2 >= 80 && nerdattackt2 <= 141) {
      nerdattackt2 = nerdattackt2 + 1;
      if (nerdattackt2 == 85 + 10 * bloodtower) {
        nerdatk2.setAnimation("fart cloud");
        nerdatk2.setFrame(0);
        nerdatk2.scale = 1;
        nerdatk2.alpha = 0.8;
        nerdatk2.x = nerd.x + nerddir * 12;
        nerdatk2.y = nerd.y + 110;
      }
      if (nerdattackt2 >= 85 + 10 * bloodtower && nerdattackt2 <= 115) {
        nerdatk2.y = nerdatk2.y + 2;
      }
      if (nerdattackt2 >= 95 && nerdattackt2 <= 120) {
        nerdatk2.scale = nerdatk2.scale + 0.015;
      }
      if (nerdattackt2 >= 110 && nerdattackt2 <= 140) {
        nerdatk2.y = nerdatk2.y - 3.5;
        nerdatk2.alpha = nerdatk2.alpha - 0.02;
        nerdatk2.scale = nerdatk2.scale + 0.015;
        if (player1.isTouching(nerdatk2)) {
          player1hp = player1hp - 3 * npcdmgmulti;
        }
        if (nerdattackt2 % 2 == 0) {
          nerdatk2.setFrame(2);
        }
      }
      if (nerdattackt2 == 141) {
        nerdatk2.x = 1000;
        nerdatk2.alpha = 1;
      }
    } else {
      if (Math.abs(player1.x - nerd.x) < 30 + bloodtower * 15) {
        if (finalboss == 1) {
          nerdattackt2 = nerdattackt2 + 1;
        }
      }
    }
    if (nerdattackt2 >= 150) {
      nerdattackt2 = 0;
    }
  }
  if (nerdhp > 0) {
    if (nerdclass != 5) {
      strokeWeight(0.5);
      textSize(6);
      fill("silver");
      rect(nerd.x - 10, nerd.y - 43, 23, 2);
      fill("white");
      text("- Nerd -", nerd.x + 1.5, nerd.y - 45.5);
      rect(nerd.x - 10, nerd.y - 43, 23 * ((nerdhp - nerdmaxhp * 0.5) / (nerdmaxhp * 0.5)), 2);
    } else {
      strokeWeight(1);
      textSize(12);
      fill("silver");
      rect(nerd.x - 20, nerd.y - (43 + nerd.scale * 51.5), 46, 4);
      fill("white");
      text("- Colossal Nerd -", nerd.x + 1.5, nerd.y - (43 + nerd.scale * 55));
      rect(nerd.x - 20, nerd.y - (43 + nerd.scale * 51.5), 46 * (nerdhp / (nerdmaxhp * 0.5)), 4);
    }
    if (nerdhp != nerdmaxhp) {
      if (nerdclass != 5) {
        strokeWeight(2);
        textSize(14);
        fill("silver");
        rect(50, 60, 300, 8);
        fill("white");
        text("- Nerd -", 200, 50);
        rect(50, 60, 300 * ((nerdhp - nerdmaxhp * 0.5) / (nerdmaxhp * 0.5)), 8);
      } else {
        strokeWeight(4);
        textSize(28);
        fill("silver");
        rect(-95, -50, 600, 16);
        fill("white");
        text("- Colossal Nerd -", 200, -75);
        rect(-95, -50, 600 * (nerdhp / (nerdmaxhp * 0.5)), 16);
      }
    }
  }
}
function npc_champion() {
  champ.scale = 0.75 + bloodtower * 0.25;
  champ.collide(iwalls);
  if (!(champ.velocityY > 0 && champcombot >= 1)) {
    champ.velocityY = champ.velocityY + 0.65;
  } else {
    champcombot = champcombot - 1;
    champ.velocityY = 0;
  }
  if (champattackt >= 1 && champattackt <= 180) {
    champattackt = champattackt + 1;
    if (champattack == 1) {
      champatk.setAnimation("wave");
      champatk.scale = 1;
      if (champattackt <= 30) {
        champ.setAnimation("champion");
        if (champattackt >= Math.round(30 - (0.5 - champhp / champmaxhp) * 30) && champhp < champmaxhp * 0.5) {
          champattackt = 30;
        }
      }
      if (champattackt == 30) {
        champ.setAnimation("champion_slash");
        champ.setFrame(0);
        champ.setCollider("rectangle", 20 * champdir, 0, 100, 150);
      }
      if (champattackt == 36) {
        champ.setCollider("rectangle", 20 * champdir, 0, 225, 150);
        if (champ.isTouching(player1)) {
          player1.velocityX = player1.velocityX + 6 * champdir;
          player1hp = player1hp - (30  + (fl * 0.1)) * npcdmgmulti;
        }
        champ.setCollider("rectangle", 20 * champdir, 0, 100, 150);
      }
      if (champattackt == 40) {
        champatk.setFrame(0);
        champatk.play();
        champatk.x = champ.x + champdir * 40;
        champatk.y = champ.y + (5 + champ.scale * 40);
        champatk.mirrorX(champdir);
        champ.setCollider("rectangle");
        champ.setAnimation("champion");
      }
      if (champattackt >= 30 && champattackt <= 89) {
        if (champattackt % 2 == 0) {
          champatk.x = champatk.x + champdir * 10;
          if (champatk.isTouching(player1)) {
            player1.velocityX = player1.velocityX + 1.5 * champdir;
            player1hp = player1hp - (3  + (fl * 0.1)) * npcdmgmulti;
          }
        }
      }
      if (champattackt >= 90) {
        champatk.x = 1000;
      }
      if (champattackt >= Math.round(120 - (0.50 - champhp / champmaxhp) * 30) && champhp < champmaxhp * 0.5) {
        champattackt = 209;
      }
    }
    if (champattack == 2) {
      champatk.setAnimation("axe");
      champatk.scale = champ.scale;
      if (champattackt <= 20) {
        champ.setAnimation("champion");
        if (champattackt >= Math.round(20 - (0.5 - champhp / champmaxhp) * 20) && champhp < champmaxhp * 0.5) {
          champattackt = 20;
        }
      }
      if (champattackt == 20) {
        champ.setAnimation("champion_slash");
        champ.setFrame(0);
        champ.setCollider("rectangle", 20 * champdir, 0, 100, 150);
      }
      if (champattackt == 28) {
        champatk.setFrame(0);
        champatk.play();
        champatk.rotation = 0;
        champatk.x = champ.x + champdir * 40;
        champatk.y = champ.y - 30;
        champatk.setVelocity(champdir * 4, -0.05 * Math.abs(player1.x - champ.x));
        champatk.mirrorX(champdir);
        champ.setCollider("rectangle");
        champ.setAnimation("champion");
      }
      if (champattackt >= 29 && champattackt <= 89) {
        if (champattackt % 2 == 0) {
          champatk.rotation = champatk.rotation + 44 * champdir;
          champatk.velocityY = champatk.velocityY + 1.2;
          if (champatk.isTouching(player1)) {
            player1.velocityX = player1.velocityX + 2 * champdir;
            player1.velocityY = player1.velocityY + 2;
            player1hp = player1hp - (6 + (fl * 0.1)) * npcdmgmulti;
          }
        }
      }
      if (champattackt >= 90) {
        champatk.setVelocity(0, 0);
        champatk.rotation = 0;
        champatk.x = 1000;
      }
      if (champattackt >= Math.round(120 - (0.5 - champhp / champmaxhp) * 30) && champhp < champmaxhp * 0.5) {
        champattackt = 209;
      }
    }
    if (champattack == 3) {
      champatk.setAnimation("aydenboom");
      champatk.scale = 0.5;
      if (champattackt <= 20) {
        champ.setAnimation("champion");
        if (champattackt >= Math.round(20 - (0.5 - champhp / champmaxhp) * 20) && champhp < champmaxhp * 0.5) {
          champattackt = 20;
        }
      }
      if (champattackt == 20) {
        champ.setAnimation("champion_stomp");
        champ.setFrame(0);
        champatk.alpha = 0.5;
      }
      if (champattackt == 60) {
        champatk.setFrame(0);
        champatk.play();
        champatk.rotation = 0;
        champatk.x = champ.x + champdir * 40;
        champatk.y = champ.y + (5 + champ.scale * 30);
        champatk.mirrorX(champdir);
        champ.setAnimation("champion");
      }
      if (champattackt >= 60 && champattackt <= 89) {
        if (champattackt % 2 == 0) {
          if (champatk.isTouching(player1) && champatk.rotation == 0) {
            champatk.rotation = 1;
            player1.velocityX = player1.velocityX + 20 * champdir;
            player1.y = player1.y - 10;
            player1.velocityY = -15;
            player1hp = player1hp - (15  + fl * 0.5) * npcdmgmulti;
          }
        }
      }
      if (champattackt >= 65) {
        champatk.alpha = 1;
        champatk.x = 1000;
      }
      if (champattackt >= Math.round(90 - (0.5 - champhp / champmaxhp) * 25) && champhp < champmaxhp * 0.5) {
        champattackt = 209;
      } else if ((champattackt >= 150 + champatk.rotation * -60)) {
        champattackt = 209;
      }
    }
  } else {
    if (player1.x > champ.x) {
      champdir = 1;
    } else {
      champdir = -1;
    }
    champ.mirrorX(champdir);
    if ((champhp != champmaxhp || bloodtower == 1) && champcombot == 0) {
      if (Math.abs(champ.x - player1.x) > 40) {
        champ.x = champ.x + champdir * (0.5 + bloodtower);
        champ.setAnimation("champion_walk");
        champ.play();
      } else {
        champ.setAnimation("champion");
      }
      champattackt = champattackt + 1;
    } else {
      champ.setAnimation("champion");
    }
  }
  if (champattackt >= 210) {
    if (champattack == 3 && champatk.rotation == 1) {
      champattack = 1;
      champattackt = 25;
      champatk.rotation = 0;
    } else {
      if (Math.abs(champ.x - player1.x) < 133 * champ.scale) {
        if ((randomNumber(1, 4)) <= 4) {
          champattack = 1;
        } else {
          champattack = 3;
        }
      } else {
        if ((randomNumber(1, 4)) <= 3) {
          champattack = 2;
        } else {
          champattack = 3;
        }
      }
      champattackt = 0;
    }
  }
  if (champhp < champmaxhp * 0.5) {
    champ.tint = "red";
  } else {
    champ.tint = "white";
  }
  if (champhp > 0) {
    strokeWeight(0.5);
    textSize(6);
    fill("silver");
    rect(champ.x - (10 + champdir * -15), champ.y - 80 * champ.scale, 23, 2);
    fill("white");
    text("- Champion -", champ.x + (1.5 + champdir * 15), champ.y - (80 * champ.scale + 2.5));
    rect(champ.x - (10 + champdir * -15), champ.y - 80 * champ.scale, 23 * (champhp / champmaxhp), 2);
  }
}
function nerdwalk(spd, conA, conB) {
  if (player1.x > nerd.x) {
    nerddir = 1;
  } else {
    nerddir = -1;
  }
  if (nerdhp != nerdmaxhp && nerdcombot == 0) {
    nerd.x = nerd.x + nerddir * (spd + bloodtower * 0.5);
    if (conA == 1) {
      nerdattackt = nerdattackt + 1;
    }
    if (nerdclass == 1 && conB == 1) {
      if (Math.abs(player1.x - nerd.x) < 80) {
        nerdattackt = nerdattackt + 1;
      }
    }
    nerd.play();
  } else {
    nerd.pause();
  }
}
function controls() {
  gravity_n_collisions();
  if (player1stun == 0) {
    if ((keyDown("left") || (keyDown("right"))) || (keyDown("h") || keyDown("k"))) {
      if (player1jump == 1) {
        player1.setAnimation("basewalk");
        player1.play();
      } else {
        player1.setAnimation("basewalk");
        player1.setFrame(0);
        player1.pause();
      }
      } else {
      player1.setAnimation("base");
    }
    if (keyDown("h") || keyDown("left")) {
      if (player1class == 0) {
        if ((attack4t >= 1 && attack4t <= 210) && champion != 1) {
          walk_spd_fun(-1, 5);
        } else {
          walk_spd_fun(-1, 3);
        }
      }
      if (player1class == 1) {
        walk_spd_fun(-1, 3.5);
      }
      if (player1class == 2) {
        walk_spd_fun(-1, 3);
      }
      if (player1class == 3) {
        walk_spd_fun(-1, 3.5);
      }
      if (player1class == 4) {
        walk_spd_fun(-1, 3);
      }
      if (player1class == 5) {
        walk_spd_fun(-1, 4);
      }
      if (player1class == 6) {
        walk_spd_fun(-1, 4);
      }
      if (player1class == 7) {
        walk_spd_fun(-1, 3);
      }
      player1.mirrorX(-1);
      player1dir = -1;
    }
    if (keyDown("k") || keyDown("right")) {
      if (player1class == 0) {
        if ((attack4t >= 1 && attack4t <= 210) && champion != 1) {
          walk_spd_fun(1, 5);
        } else {
          walk_spd_fun(1, 3);
        }
      }
      if (player1class == 1) {
        walk_spd_fun(1, 3.5);
      }
      if (player1class == 2) {
        walk_spd_fun(1, 3);
      }
      if (player1class == 3) {
        walk_spd_fun(1, 3.5);
      }
      if (player1class == 4) {
        walk_spd_fun(1, 3);
      }
      if (player1class == 5) {
        walk_spd_fun(1, 4);
      }
      if (player1class == 6) {
        walk_spd_fun(1, 4);
      }
      if (player1class == 7) {
        walk_spd_fun(1, 3);
      }
      player1.mirrorX(1);
      player1dir = 1;
    }
    if ((keyDown("up") || keyDown("u")) && player1jump >= 1) {
      player1.velocityY = -10;
      player1jump = player1jump - 1;
    }
  }
  if (player1stun == 1) {
    player1.setAnimation("basestun");
    player1stunt = player1stunt - 1;
    if (player1.velocityY < 0) {
      player1.velocityY = 0;
    }
  }
  if (player1stunt <= 0) {
    player1stun = 0;
    player1stunt = 0;
  } else {
    player1stun = 1;
  }
}
function walk_spd_fun(dir, class_spd) {
  player1.x = player1.x + dir * ((class_spd * speedmulti) / (player1combot + 1));
}
function gravity_n_collisions() {
  gainjump(iwall4, iwall4height);
  gainjump(platform1, platform1height);
  if ((keyDown("down") || keyDown("j")) && player1stun == 0) {
    if (player1.velocityY < 6) {
      player1.velocityY = 6;
    }
  } else {
    collideob(platform1, platform1height);
  }
  player1.collide(iwalls);
  if (!(player1.velocityY > 0 && player1combot == 1)) {
    player1.velocityY = player1.velocityY + 0.65;
  } else {
    player1.velocityY = 0;
  }
}
function gainjump(ob, obheight) {
  if (ob.isTouching(player1) && player1.y < ob.y - (obheight / 2 + 0.6)) {
    if (player1.velocityY > -1) {
      player1jump = player1maxjump;
    }
  }
}
function collideob(ob, obheight) {
  if (player1.y + 23 < ob.y - (obheight / 2 + 0.6)) {
    player1.collide(ob);
  }
}
function regen() {
  if (player1attackt == 0) {
    if (player1stamina < player1maxstamina) {
      player1stamina = player1stamina + ((1 + dragonbuff * 1.2) + extrastaminaregen);
    }
    if (player1stamina < player1maxstamina && floornpcs == 0) {
      player1stamina = player1stamina + (1 + extrastaminaregen);
    }
  }
  if (player1hp < player1maxhp) {
    player1regent = player1regent + 1;
    if (regenamount >= 1) {
      if ((player1regent >= 7 || floornpcs == 0 && player1regent >= 3) || player1class == 0 && player1regent >= 5) {
        player1hp = player1hp + 1;
        regenamount = regenamount - 1;
        player1regent = 0;
      }
    }
  }
  if (player1stamina > player1maxstamina) {
    player1stamina = player1maxstamina;
  }
  if (player1hp >= player1maxhp) {
    player1hp = player1maxhp;
  }
}
function clouds() {
  skycloud1(cx1, cy1, csize1);
  cx1 = cx1 - (1.5 + csize1 * 0.04);
  if (cx1 < -50 - csize1 * 1.5 ) {
    cy1 = randomNumber(1, 400);
    csize1 = randomNumber(40, 150);
    cx1 = 450 + csize1 * 1.5;
  }
}
function modifiers() {
  fill("black");
  if (keyDown("y")) {
    
  } else {
    rect(100, 0, 200, 400);
  }
  textAlign(CENTER, BASELINE);
  fill("lime");
  textSize(10);
  if (keyWentDown("t")) {
    modadd = modadd + 1;
  }
  if (modadd > 1) {
    modadd = 0;
  }
  text("Coins: " + (coins + " [1]"), 200, 15);
  text("Health regeneration (" + (Math.round((extraregenmulti + 0.15) * 100) + "%) [2]"), 200, 30);
  text("Movement speed (" + (Math.round(speedmulti * 100) + "%) [3]"), 200, 45);
  text("Attack damage (" + (Math.round(dmmulti * 100) + "%) [4]"), 200, 60);
  text("Stamina regeneration (" + (Math.round((extrastaminaregen + 1) * 100) + "%) [5]"), 200, 75);
  text("Health (" + (Math.round(player1hp) + ") [6]"), 200, 90);
  text("Ultimate (" + (Math.round(ultimate) + ") [7]"), 200, 105);
  text("Ultimate charge (" + (Math.round(ultcharge / 10) + "%) [8]"), 200, 120);
  text("Class (" + (Math.round(player1class) + ") [9]"), 200, 135);
  text("Floor (" + (Math.round(fl) + ") [G]"), 200, 150);
  text("Champion (" + (Math.round(champion) + ") [F]"), 200, 165);
  text("Sabillon clicks (" + (Math.round(sabillonclick) + ") [H]"), 200, 180);
  text("Dragon Blessing (" + (Math.round(blessedt) + ") [J]"), 200, 195);
  if (modadd == 1) {
    if (keyDown("1")) {
      coins = coins + 1;
    }
    if (keyDown("2")) {
      extraregenmulti = extraregenmulti + 0.01;
    }
    if (keyDown("3")) {
      speedmulti = speedmulti + 0.01;
    }
    if (keyDown("4")) {
      dmmulti = dmmulti + 0.01;
    }
    if (keyDown("5")) {
      extrastaminaregen = extrastaminaregen + 0.01;
    }
    if (keyDown("6")) {
      player1hp = player1hp + 1;
    }
    if (keyDown("7")) {
      ultimate = 1;
    }
    if (keyDown("8")) {
      ultcharge = ultcharge + 10;
    }
    if (keyWentDown("9") && player1class < 7) {
      player1class = player1class + 1;
    }
    if (keyDown("f")) {
      champion = 1;
    }
    if (keyWentDown("g") && fl < 30) {
      fl = fl + 1;
      clearfl();
      floort = 2;
    }
    if (keyDown("h")) {
      sabillonclick = sabillonclick + 1;
    }
    if (keyDown("j") && bgm1t == 0) {
      bgm1t = 1;
    }
  }
  if (modadd == 0) {
    if (keyDown("1")) {
      coins = coins - 1;
    }
    if (keyDown("2")) {
      extraregenmulti = extraregenmulti - 0.01;
    }
    if (keyDown("3")) {
      speedmulti = speedmulti - 0.01;
    }
    if (keyDown("4")) {
      dmmulti = dmmulti - 0.01;
    }
    if (keyDown("5")) {
      extrastaminaregen = extrastaminaregen - 0.01;
    }
    if (keyDown("6")) {
      player1hp = player1hp - 1;
    }
    if (keyDown("7")) {
      ultimate = 0;
    }
    if (keyDown("8")) {
      ultcharge = ultcharge - 10;
    }
    if (keyWentDown("9") && player1class > 0) {
      player1class = player1class - 1;
    }
    if (keyDown("f")) {
      champion = 0;
    }
    if (keyWentDown("g") && fl > 0) {
      fl = fl - 1;
      clearfl();
      floort = 2;
    }
    if (keyDown("h")) {
      sabillonclick = sabillonclick - 1;
    }
  }
  text("Mods add: " + modadd + " [t]", 200, 390);
}
function skycloud1(c1, c2, c3) {
  noStroke();
  if (bloodtower == 1) {
    fill(rgb(255, 0, 0));
  } else {
    fill("white");
  }
  ellipse(c1 - c3 * 0.7, c2, c3, c3);
  ellipse(c1 - c3 * 0.7, c2, c3, c3);
  ellipse(c1, c2, c3, c3);
  ellipse(c1 + c3 * 0.7, c2, c3, c3);
}
function re_tower() {
  if (mousePressedOver(retower_button)) {
    if (mouseWentDown("leftButton")) {
      retower_button.setFrame(0);
      retower_menu = retower_menu + 1;
    }
    if (retower_menu > 1) {
      retower_button.setFrame(1);
      retower_menu = 0;
    }
  }
  if (retower_menu == 1) {
    noStroke();
    fill("black");
    rect(45, 120, 310, 160);
    fill("blue");
    rect(50, 125, 300, 150);
    textSize(15);
    fill("white");
    text("Re:Tower", 200, 145);
    textSize(12);
    text("[Press 1] Class change: Blades - 120 coins", 200, 165);
    text("[Press 2] Class change: Willis - 267 coins", 200, 180);
    text("[Press 3] Class change: Demon - 320 coins", 200, 195);
    text("Your coins: " + coins, 200, 270);
    if ((keyWentDown("1") && player1class != 5) && coins >= 120) {
      player1class = 5;
      clearclass();
      coins = coins - 120;
    }
    if ((keyWentDown("2") && player1class != 6) && coins >= 267) {
      player1class = 6;
      clearclass();
      coins = coins - 267;
    }
    if ((keyWentDown("3") && player1class != 7) && coins >= 320) {
      player1class = 7;
      clearclass();
      coins = coins - 320;
    }
  }
}

// -----
    try { window.draw = draw; } catch (e) {}
    switch (stage) {
      case 'preload':
        if (preload !== window.preload) { preload(); }
        break;
      case 'setup':
        if (setup !== window.setup) { setup(); }
        break;
    }
  }
  window.wrappedExportedCode = wrappedExportedCode;
  wrappedExportedCode('preload');
};

window.setup = function () {
  window.wrappedExportedCode('setup');
};
