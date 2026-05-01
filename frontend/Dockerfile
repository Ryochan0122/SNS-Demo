# ベースイメージ
FROM node:20

# 作業ディレクトリ
WORKDIR /usr/src/app

# 依存関係をコピーしてインストール
COPY package*.json ./
RUN npm install

# アプリのコピー
COPY . .

# ポートを開放
EXPOSE 3000

# 起動コマンド
CMD ["npm", "start"]