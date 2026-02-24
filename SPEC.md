# 帰属本体類似度のための MinHash 算出仕様

BMS譜面ファイルから、帰属する本体情報の類似度をあらわす MinHash の算出方法を定義します。  
算出過程は主に3ステップに分かれます。

1. 譜面ファイルから本体のヒントとなる特徴を文字列の集合として抽出する - [src/feature_set/SPEC.md](src/feature_set/SPEC.md)
2. 特徴文字列の集合をそれぞれハッシュ化し、uint32 の集合に変換する - [src/token_hasher/SPEC.md](src/token_hasher/SPEC.md)
3. uint32 の集合を入力として、MinHash を一意に算出する - [src/min_hasher/SPEC.md](src/min_hasher/SPEC.md)

詳細な仕様は工程ごとのリンクをご覧ください。  
本仕様に則り計算することで、いかなる環境でもひとつの譜面からただひとつの MinHash を得ることができます。  
これは、異なるサービスやソフトウェアで同じ類似度情報を共有利用することに役立ちます。