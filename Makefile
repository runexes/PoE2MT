NPM  := npm

.PHONY: install start dev build serve lint format format-check test

install:
	$(NPM) install

start:
	$(NPM) run start

dev:
	$(NPM) run build:watch

build:
	$(NPM) run build

serve:
	$(NPM) run serve

lint:
	$(NPM) run lint

format:
	$(NPM) run format

format-check:
	$(NPM) run format:check

test:
	$(NPM) test
