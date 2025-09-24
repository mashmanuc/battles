class Config:
    
    MONGO_KEY =       'mongodb+srv://mashmanuc:1WTFCFWcW5gbAYCU@cluster0.vbybi6i.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'

    MONGO_URI_NEWS = 'mongodb+srv://geometria01k:3dB2OH3xJx2QsgJ6@cluster0.4axj9.mongodb.net/news?retryWrites=true&w=majority'
    MONGO_URI_PSY=  'mongodb+srv://psychsoup2024:moIxkgRD7j1Yo5NT@cluster0.bafnr.mongodb.net/?retryWrites=true&w=majority'
    # MONGO_URI_PS=  'mongodb+srv://psychsoup2024:moIxkgRD7j1Yo5NT@cluster0.bafnr.mongodb.net/?retryWrites=true&w=majority'
    MONGO_MY_PSYCH=  'mongodb+srv://mypsychsoup:S12FRuhSZZyvrOIJ@cluster0.l4rom.mongodb.net/my_psych?retryWrites=true&w=majority'
    MONGO_URI_USERS = 'mongodb+srv://mashmanuc:1WTFCFWcW5gbAYCU@cluster0.vbybi6i.mongodb.net/users?retryWrites=true&w=majority'
    MONGO_URI_USERS_ATTEN='mongodb+srv://attendances03:TNKg6i1BremBgnvc@cluster0.pau7y.mongodb.net/userss'

    MONGO_URI_nmt_zno = 'mongodb+srv://mashmanuc03:UvAcWirejX19fnpA@cluster0.xbvo1fh.mongodb.net/algebra_7k?retryWrites=true&w=majority'

    MONGO_URI_M4="mongodb+srv://mathematik04k:NCeU3wJS4mYiJzL4@cluster0.cg4di.mongodb.net/mathematika_4k?retryWrites=true&w=majority"
    MONGO_URI_M5="mongodb+srv://mathematik05k:UueVOv32oLQraNrG@cluster0.gpxq8rd.mongodb.net/mathematika_5k?retryWrites=true&w=majority"
    MONGO_URI_M6="mongodb+srv://mathematik06k:D5jvO3L8lq6yLtNK@cluster0.gyq54qh.mongodb.net/mathematika_6k?retryWrites=true&w=majority"

    MONGO_URI_A7='mongodb+srv://algebra07k:zkbXRnnpHd7qAP44@cluster0.swxxslp.mongodb.net/algebra_7k?retryWrites=true&w=majority'
    MONGO_URI_A8="mongodb+srv://algebra08k:7q5Nx7wDtCSwWlFo@cluster0.d4wb6u8.mongodb.net/algebra_8k?retryWrites=true&w=majority" 
    MONGO_URI_A9="mongodb+srv://algebra09k:smGtwcPeXNb4UQgn@cluster0.khnofja.mongodb.net/algebra_9k?retryWrites=true&w=majority"  
    MONGO_URI_A10 = "mongodb+srv://algebra10k:spKjxylH0xS8wOlf@cluster0.p5sxqwt.mongodb.net/algebra_10k?retryWrites=true&w=majority"
    MONGO_URI_A11 = "mongodb+srv://algebra011k:DiCzKrWUO0APoLRD@cluster0.rrbwosd.mongodb.net/algebra_11k?retryWrites=true&w=majority"

    MONGO_URI_G7 = 'mongodb+srv://geometria07k:clv9mZbd7cs4KghJ@cluster0.hrcsnid.mongodb.net/geometria_7k?retryWrites=true&w=majority'
    MONGO_URI_G8 = 'mongodb+srv://geometria08k:m1FlPPqF8eIeRntO@cluster0.urtve1h.mongodb.net/geometria_8k?retryWrites=true&w=majority'
    MONGO_URI_G9 = 'mongodb+srv://geometria09k:6r9OWtra3Lv1WmLe@cluster0.al7jjsc.mongodb.net/geometria_9k?retryWrites=true&w=majority'
    MONGO_URI_G10 = "mongodb+srv://geometria10k:VRkPTgH97Du1Ecrb@cluster0.xesbn1f.mongodb.net/geometria_10k?retryWrites=true&w=majority"
    MONGO_URI_G11 = "mongodb+srv://geometria11k:yFPAzHx5iMaIXrXh@cluster0.vvkqrsv.mongodb.net/geometria_11k?retryWrites=true&w=majority"




   
    # MONGO_URI_G9 = 'mongodb+srv://mashmanucw:hNdmrYxb6IlQ4Xqq@cluster0.sswadua.mongodb.net/geometria_9k?retryWrites=true&w=majority'
    # MONGO_URI_G8 = 'mongodb+srv://ivansirko8191:9GiyjOHyDcL6iqID@cluster0.rpwr26z.mongodb.net/geometria_8k?retryWrites=true&w=majority'
    # MONGO_URI_G7 = 'mongodb+srv://mashmanuc03:UvAcWirejX19fnpA@cluster0.xbvo1fh.mongodb.net/geometria_7k?retryWrites=true&w=majority'

    # MONGO_URI_A9 = 'mongodb+srv://mashmanucw:hNdmrYxb6IlQ4Xqq@cluster0.sswadua.mongodb.net/algebra_9k?retryWrites=true&w=majority'
    # MONGO_URI_A8 = 'mongodb+srv://ivansirko8191:9GiyjOHyDcL6iqID@cluster0.rpwr26z.mongodb.net/algebra_8k?retryWrites=true&w=majority'
    # MONGO_URI_M5 = 'mongodb+srv://mashmanuc0:uMddEXvTP91z8i48@cluster0.en8nf27.mongodb.net/mathematika_5k?retryWrites=true&w=majority'
    # MONGO_URI_M6 = 'mongodb+srv://mashmanuc:w3RmcqKTihBTTXEa@cluster0.dcrprlm.mongodb.net/mathematika_6k?retryWrites=true&w=majority'
    SECURITY_PASSWORD_SALT='3a6297a00c99f1fgjk3661d240f452618brtfjhe5010e6c3e6a794ac587ce60facdtjh6f9632'
    SECRET_KEY = 'dFt5Fn3CZEFnbj3hhf000zsvz00zv0zvvvyip863vvvsegvvvvv0dfgseZ5ftjfj55555dRsXS9UhkLaH3q3'
    SECURITY_REGISTERABLE = False
    SECURITY_SEND_REGISTER_EMAIL = False
    SECURITY_CHANGEABLE = True
    SECURITY_TRACKABLE = True
    
    SECURITY_LOGIN_URL = '/login'
    SECURITY_LOGOUT_URL = '/logout'
    SECURITY_POST_LOGIN_VIEW = '/'
    SECURITY_POST_LOGOUT_VIEW = '/'
    SECURITY_PASSWORD_HASH = 'pbkdf2_sha256'
    SECURITY_CSRF_PROTECT_MECHANISMS = ['session']
    
config = Config()
