#!/bin/bash
# Copies course material from the private repositories to the places where participants open it: pages, decks and
# files into public/ of this site, notebooks into the public exercise repositories. The clones of all repositories
# lie beside this one. What is committed in a clone is copied, byte for byte; uncommitted work stays out.
#
#   bash scripts/copy-materials.sh                copies, and names what has to be committed
#   bash scripts/copy-materials.sh live           compares what is online with the committed originals
#   bash scripts/copy-materials.sh copy <name>    only the lines of the table that contain <name>, so that work that
#   bash scripts/copy-materials.sh live <name>    others have not finished stays where it is
#
# A line of the table: repository, file or folder in it, target repository, file or folder in that.
set -euo pipefail
ORG=eth-bmai-fs27
TABLE='
w1-cx-private        drw/drw.ipynb                                          w1-cx-public  drw/drw.ipynb
w1-cx-private        drw/drw_prepare.py                                     w1-cx-public  drw/drw_prepare.py
w1-cx-private        drw/drw_finish.py                                      w1-cx-public  drw/drw_finish.py
w1-lecture-material  matrices-and-networks/page/matrix-calculations         BMAI-PAGE     public/viz/we1/matrix-calculations
w1-lecture-material  matrices-and-networks/page/neural-networks             BMAI-PAGE     public/viz/we1/neural-networks
w1-lecture-material  basic-optimization/index.html                          BMAI-PAGE     public/viz/we1/basic-optimization/index.html
w1-lecture-material  drw/index.html                                         BMAI-PAGE     public/viz/we1/drw/index.html
w1-lecture-material  game-theory/places/index.html                          BMAI-PAGE     public/viz/game-theory/places/index.html
w1-lecture-material  game-theory/ad-auction/index.html                      BMAI-PAGE     public/viz/game-theory/ad-auction/index.html
w1-lecture-material  game-theory/negotiators/index.html                     BMAI-PAGE     public/viz/game-theory/negotiators/index.html
w1-lecture-material  game-theory/pricing-agents/index.html                  BMAI-PAGE     public/viz/game-theory/pricing-agents/index.html
w1-lecture-material  game-theory/recommended/index.html                     BMAI-PAGE     public/viz/game-theory/recommended/index.html
w1-lecture-material  game-theory/tomorrow/index.html                        BMAI-PAGE     public/viz/game-theory/tomorrow/index.html
w1-lecture-material  game-theory/price-war/index.html                       BMAI-PAGE     public/viz/game-theory/price-war/index.html
w1-lecture-material  chocolate-museum/index.html                            BMAI-PAGE     public/viz/we1/chocolate-museum/index.html
w1-lecture-material  chocolate-museum/old-address/index.html                BMAI-PAGE     public/viz/we1/supermarket/index.html
w2-lecture-material  agents/notebook/hotel.py                               w2-cx-public  stolen-recipe/hotel.py
w2-lecture-material  agents/notebook/hotel_drawing.json                     w2-cx-public  stolen-recipe/hotel_drawing.json
w2-lecture-material  agents/notebook/stolen_recipe.ipynb                    w2-cx-public  stolen-recipe/stolen_recipe.ipynb
w2-lecture-material  agents/notebook/stolen_recipe_solutions.ipynb          w2-cx-public  stolen-recipe/stolen_recipe_solutions.ipynb
w2-lecture-material  agents/page/index.html                                 BMAI-PAGE     public/viz/we2/inside-the-robot/index.html
w2-lecture-material  gift-card/sketch/index.html                            BMAI-PAGE     public/viz/we2/gift-card/index.html
w2-lecture-material  meeting/page/index.html                                BMAI-PAGE     public/viz/we2/meeting/index.html
w2-lecture-material  meeting/notebook/meeting.ipynb                         w2-cx-public  meeting/meeting.ipynb
w2-lecture-material  meeting/notebook/meeting_solutions.ipynb               w2-cx-public  meeting/meeting_solutions.ipynb
w2-lecture-material  rag/similarity/sketch/index.html                       BMAI-PAGE     public/viz/we2/matchmaker/index.html
w2-lecture-material  rag/contrastive-learning/sketch/1_speed_dating.html    BMAI-PAGE     public/viz/we2/contrastive-learning/1_speed_dating.html
w2-lecture-material  rag/contrastive-learning/sketch/3_useless_shop.html    BMAI-PAGE     public/viz/we2/contrastive-learning/3_useless_shop.html
w2-lecture-material  rag/contrastive-learning/sketch/softmax.html           BMAI-PAGE     public/viz/we2/contrastive-learning/softmax.html
w2-lecture-material  rag/contrastive-learning/sketch/softmax_rows.html      BMAI-PAGE     public/viz/we2/contrastive-learning/softmax_rows.html
w2-lecture-material  shell-game/page/index.html                             BMAI-PAGE     public/viz/we2/shell-game/index.html
w2-lecture-material  shell-game/notebook/shell_game.ipynb                   w2-cx-public  shell-game/shell_game.ipynb
w2-lecture-material  shell-game/notebook/shell_game_solutions.ipynb         w2-cx-public  shell-game/shell_game_solutions.ipynb
w2-lecture-material  spy-game/page/index.html                               BMAI-PAGE     public/viz/we2/stolen-recipe/index.html
w2-lecture-material  titanic-embeddings/page/index.html                     BMAI-PAGE     public/viz/we2/titanic/index.html
w2-lecture-material  titanic-embeddings/notebook/titanic.csv                w2-cx-public  titanic/titanic.csv
w2-lecture-material  titanic-embeddings/notebook/titanic.ipynb              w2-cx-public  titanic/titanic.ipynb
w2-lecture-material  titanic-embeddings/notebook/titanic_solutions.ipynb    w2-cx-public  titanic/titanic_solutions.ipynb
w2-lecture-material  training-llms/page/index.html                          BMAI-PAGE     public/viz/we2/weather-robot/index.html
w2-lecture-material  training-llms/notebook/weather_robot.ipynb             w2-cx-public  weather-robot/weather_robot.ipynb
w2-lecture-material  training-llms/notebook/weather_robot_solutions.ipynb   w2-cx-public  weather-robot/weather_robot_solutions.ipynb
w3-cx-private        ships/DATA.md                                          w3-cx-public  ships/DATA.md
w3-cx-private        ships/bay_2017-06-19.jpg                               w3-cx-public  ships/bay_2017-06-19.jpg
w3-cx-private        ships/bay_2017-07-19.jpg                               w3-cx-public  ships/bay_2017-07-19.jpg
w3-cx-private        ships/photos.npz                                       w3-cx-public  ships/photos.npz
w3-cx-private        ships/ships.ipynb                                      w3-cx-public  ships/ships.ipynb
w3-cx-private        ships/ships_solutions.ipynb                            w3-cx-public  ships/ships_solutions.ipynb
w3-cx-private        ships/ships_tools.py                                   w3-cx-public  ships/ships_tools.py
w3-lecture-material  cnn/index.html                                         BMAI-PAGE     public/viz/we3/cnn/index.html
w3-lecture-material  diffusion/index.html                                   BMAI-PAGE     public/viz/we3/diffusion/index.html
w3-lecture-material  diffusion/origins/index.html                           BMAI-PAGE     public/viz/we3/diffusion/origins/index.html
w3-lecture-material  ships/index.html                                       BMAI-PAGE     public/viz/we3/ships/index.html
w3-lecture-material  unet/index.html                                        BMAI-PAGE     public/viz/we3/unet/index.html
w4-cx-private        apple-orange-autoencoder/apple_orange_autoencoder.ipynb w4-cx-public  apple-orange-autoencoder/apple_orange_autoencoder.ipynb
w4-cx-private        manifold-games/manifold-explorer                       BMAI-PAGE     public/exercises/we4/manifold-games/manifold-explorer
w4-cx-private        manifold-games/sunrise-machine                         BMAI-PAGE     public/exercises/we4/manifold-games/sunrise-machine
w4-cx-private        pufferfish-autoencoder/pufferfish_autoencoder.ipynb    w4-cx-public  pufferfish-autoencoder/pufferfish_autoencoder.ipynb
w4-cx-private        pufferfish-autoencoder/pufferfish_autoencoder_solutions.ipynb w4-cx-public  pufferfish-autoencoder/pufferfish_autoencoder_solutions.ipynb
w4-cx-private        pufferfish-autoencoder/pytorch_example.ipynb           w4-cx-public  pufferfish-autoencoder/pytorch_example.ipynb
w4-cx-private        pufferfish-vae/pufferfish_vae.ipynb                    w4-cx-public  pufferfish-vae/pufferfish_vae.ipynb
w4-cx-private        sunrise-cnn/sunrise_season_classifier.ipynb            w4-cx-public  sunrise-cnn/sunrise_season_classifier.ipynb
w4-cx-private        sunrise-cnn/sunrise_time_regression.ipynb              w4-cx-public  sunrise-cnn/sunrise_time_regression.ipynb
w4-cx-private        sunrise-cnn/sunrise_time_regression_solutions.ipynb    w4-cx-public  sunrise-cnn/sunrise_time_regression_solutions.ipynb
w4-lecture-material  manifolds/index.html                                   BMAI-PAGE     public/viz/we4/manifolds/index.html
w4-lecture-material  vae/yogurt-cups                                        BMAI-PAGE     public/viz/we4/yogurt-cups
w4-lecture-material  vae/index.html                                         BMAI-PAGE     public/viz/we4/vae/index.html
w4-lecture-material  cvae/index.html                                        BMAI-PAGE     public/viz/we4/cvae/index.html
'

cd "$(dirname "$0")/../.."
mode=${1:-copy}
only=${2:-}
wrong=0
lines=0

case $mode in copy | live) ;; *) echo "copy or live, then a name if wanted: $mode is neither" >&2; exit 1 ;; esac

# The address of a file that participants open: this site, or GitHub's plain files (up to five minutes old).
address() {
  if [ "$1" = BMAI-PAGE ]; then echo "https://$ORG.github.io/BMAI-PAGE/${2#public/}"; else echo "https://raw.githubusercontent.com/$ORG/$1/main/$2"; fi
}

while read -r from path to target; do
  [ -n "$from" ] || continue
  [[ "$from $path $to $target" == *"$only"* ]] || continue
  lines=$((lines + 1))
  for clone in "$from" "$to"; do
    [ -e "$clone/.git" ] || { echo "no clone of $clone in $PWD" >&2; exit 1; }
  done
  files=$(git -C "$from" ls-tree -r --name-only HEAD -- "$path")
  [ -n "$files" ] || { echo "$from holds no committed $path" >&2; exit 1; }
  [ -z "$(git -C "$from" status --porcelain -- "$path")" ] || echo "$from/$path: uncommitted changes stay out" >&2
  while IFS= read -r file; do
    copy="$target${file#"$path"}"
    if [ "$mode" = live ]; then
      url=$(address "$to" "$copy")
      if curl -fsSL "$url" 2>/dev/null | cmp -s - <(git -C "$from" show "HEAD:$file"); then echo "equal      $url"; else echo "DIFFERENT  $url"; wrong=1; fi
    else
      mkdir -p "$(dirname "$to/$copy")"
      git -C "$from" show "HEAD:$file" > "$to/$copy"
      echo "$from $(git -C "$from" rev-parse --short HEAD)  $to/$copy"
    fi
  done <<< "$files"
  if [ "$mode" = copy ] && [ -d "$to/$target" ]; then
    (cd "$to/$target" && find . -type f ! -name .DS_Store | sed 's|^\./||') | while IFS= read -r file; do
      git -C "$from" cat-file -e "HEAD:$path/$file" 2>/dev/null || echo "no longer in $from: $to/$target/$file" >&2
    done
  fi
done <<< "$TABLE"
[ "$lines" -gt 0 ] || { echo "no line of the table contains $only" >&2; exit 1; }

if [ "$mode" = copy ]; then
  echo "to commit:"
  for clone in $(awk 'NF { print $3 }' <<< "$TABLE" | sort -u); do git -C "$clone" status --short | sed "s|^|  $clone |"; done
fi
exit $wrong
